[Deutsch](https://zdoc.app/de/CingZeoi/AudioLoopbackRecorder) | 
[English](https://zdoc.app/en/CingZeoi/AudioLoopbackRecorder) | 
[Español](https://zdoc.app/es/CingZeoi/AudioLoopbackRecorder) | 
[français](https://zdoc.app/fr/CingZeoi/AudioLoopbackRecorder) | 
[日本語](https://zdoc.app/ja/CingZeoi/AudioLoopbackRecorder) | 
[한국어](https://zdoc.app/ko/CingZeoi/AudioLoopbackRecorder) | 
[Português](https://zdoc.app/pt/CingZeoi/AudioLoopbackRecorder) | 
[Русский](https://zdoc.app/ru/CingZeoi/AudioLoopbackRecorder) | 
[中文](https://zdoc.app/zh/CingZeoi/AudioLoopbackRecorder)

---

## Enregistreur audio en boucle isolé par processus
Un programme console simple écrit en C++ capable d'enregistrer en interne le son émis par un processus spécifique (ou d'exclure un processus désigné), tout en prenant aussi en charge l'enregistrement global traditionnel, entièrement réalisé à l'aide des API natives de Windows sans installer aucune carte son virtuelle.

---

### **1. À propos de ce programme (contexte)**

Au quotidien sur ordinateur, enregistrer le son interne du système est un besoin tout à fait courant, mais le résultat est souvent décevant. On souhaite souvent conserver un passage audio, mais on est sans cesse perturbé par des sons de notification soudains, des messages vocaux sans rapport ou une musique de fond, ce qui rend difficile l'obtention d'un enregistrement propre et pur.

Par exemple, vous assistez à un cours en ligne important et souhaitez l'enregistrer intégralement pour le réécouter plus tard. Le contenu est riche et la voix de l'enseignant est claire. Mais au même moment, on vous ajoute à une réunion vocale urgente d'équipe où les discussions vont bon train. Si vous utilisez alors le logiciel d'enregistrement intégré ou classique du système, il mélangera indistinctement la voix du professeur, les discussions des collègues et les divers sons de notification qui retentissent çà et là. Vous obtenez finalement un enregistrement confus presque inutilisable. Serait-il donc possible, comme lorsqu'on sélectionne une fenêtre pour une capture d'écran, de n'« enregistrer » que le son d'un logiciel précis ?

Un autre exemple concerne les utilisateurs de lecteurs d'écran souhaitant enregistrer un podcast. Ils doivent s'appuyer sur la synthèse vocale du lecteur d'écran pour parcourir des documents et effectuer des actions, mais ces annonces ne doivent en aucun cas apparaître dans le fichier final partagé. Ou à l'inverse, on souhaite enregistrer uniquement le son d'un programme précis et rien d'autre, par exemple enregistrer un tutoriel tout en capturant aussi la voix du lecteur d'écran. Plus délicat encore, de nombreux ordinateurs portables modernes ont purement supprimé la fonction « Mixage stéréo » (Stereo Mix) afin de simplifier les pilotes audio, rendant même l'enregistrement interne basique inaccessible et compliquant considérablement la création.

Pour les développeurs, des difficultés similaires existent. Supposons que vous deviez développer une application de karaoké sur PC devant enregistrer simultanément la voix sèche de l'utilisateur (entrée microphone) et la musique d'accompagnement issue d'un lecteur. Avec les implémentations audio classiques, c'est presque impossible : les méthodes habituelles n'enregistrent que le mixage système — la sortie combinée de tous les sons — sans pouvoir isoler le flux audio pur du lecteur d'accompagnement (comme QQ Music ou NetEase Cloud Music). Les développeurs doivent souvent recourir au routage audio virtuel ou à l'injection/interception de processus, des solutions complexes qui augmentent la barrière d'entrée et introduisent de l'instabilité.

C'est comparable à un outil de capture d'écran qui ne saurait capturer que tout l'écran sans pouvoir sélectionner une fenêtre particulière. L'enregistrement interne traditionnel équivaut à une « capture plein écran », mélangeant tous les sons en cours de lecture en un tout indissociable. À l'inverse, la capture audio au niveau du processus que nous mettons en œuvre équivaut à une « capture de fenêtre » précise : elle permet de cibler une application donnée et de capter uniquement son flux sonore, réalisant ainsi une véritable isolation au niveau audio.

Tous ces scénarios convergent vers un problème central : **la capture précise et isolée de flux audio au niveau du processus**.

Par le passé, la solution la plus courante consistait à utiliser des périphériques audio virtuels (tels que VB-CABLE, Voicemeeter, etc.). Les pilotes audio virtuels créent sur l'ordinateur des canaux d'entrée et de sortie virtuels permettant à l'utilisateur de « chaîner » manuellement les flux audio de différentes applications, ce qui permet effectivement une certaine séparation. Toutefois, cela exige généralement de comprendre des notions assez complexes de routage audio, de tout configurer manuellement, et la couche logicielle ajoutée peut introduire une latence ou des problèmes de stabilité difficiles à diagnostiquer.

Le tournant s'est produit vers Windows 10 2004 (build 19041). Microsoft a pour la première fois ouvert dans l'architecture audio bas niveau WASAPI la prise en charge native de la **capture audio en boucle au niveau du processus**. Autrement dit, les développeurs peuvent enfin demander directement au système d'exploitation de capturer le flux audio d'un processus donné, sans passer par des outils tiers.

Ce projet est un programme en ligne de commande léger bâti sur cette capacité système. Il vise à proposer aux utilisateurs une nouvelle approche exploitant les interfaces natives de session audio de Windows pour capturer rapidement et précisément la sortie audio d'applications spécifiques.

Plus important encore, cette fonctionnalité offre un débouché très précieux : fournir une entrée de haute qualité à la reconnaissance vocale par IA. Les modèles de transcription comme OpenAI Whisper sont très sensibles au rapport signal/bruit de l'audio en entrée. Grâce à l'approche illustrée ici, en isolant le flux audio par mode d'exclusion ou d'inclusion de processus, les utilisateurs peuvent facilement filtrer la musique de fond, les voix parasites et les notifications système d'autres applications, transmettant un flux bien plus pur au moteur de reconnaissance et améliorant nettement la précision et la fiabilité des sous-titres en direct, comptes rendus de réunion, etc. Tout cela sans matériel supplémentaire ni configuration complexe, entièrement en natif au niveau système avec d'excellentes performances.

---

### **2. Fonctionnalités et utilisation**

#### **2.1 Aperçu des fonctionnalités**

Ce programme est un outil simple d'enregistrement interne en ligne de commande articulé autour de différents niveaux de capture audio en boucle :

*   **Enregistrement en boucle global** : Capture tous les sons du périphérique de sortie audio par défaut du système, équivalent à la fonction traditionnelle « Mixage stéréo » sans dépendre d'un support matériel.
*   **Enregistrement par inclusion de processus** : Cible un identifiant de processus (PID) et n'enregistre que les sons émis par ce processus précis et tous ses processus enfants.
*   **Enregistrement par exclusion de processus** : Cible également un PID et enregistre tous les sons du système à l'exception de ceux de ce processus et de ses processus enfants.
*   **Sortie au format standard** : Tout l'audio capturé est enregistré en fichier `.wav` PCM brut (fréquence d'échantillonnage 44,1 kHz, profondeur 16 bits, stéréo deux canaux).
*   **Natif et léger** : Le programme appelle directement les API natives de Windows sans installer aucun pilote tiers ni bibliothèque dépendante ; il s'agit d'un exécutable autonome à très faible empreinte.
*   **Asynchrone et économe** : Construit sur un modèle événementiel asynchrone, avec une consommation CPU très faible pendant l'enregistrement afin de ne pas perturber les performances du système.

#### **2.2 Mode d'emploi**

##### **2.2.1 Préparation : obtenir l'ID du processus (PID)**

Avant d'utiliser le mode « Inclusion de processus » (mode 1) ou « Exclusion de processus » (mode 2), vous devez connaître l'ID du processus (PID) du programme cible. C'est un nombre dynamique qui peut changer à chaque lancement. Vous pouvez le trouver dans le Gestionnaire des tâches de Windows :

1.  Appuyez sur `Ctrl + Shift + Esc` pour ouvrir le Gestionnaire des tâches.
2.  S'il s'affiche en vue simplifiée, cliquez sur « Plus de détails » en bas à gauche pour le développer.
3.  Passez à l'onglet « Détails ».
4.  Dans la colonne « Nom », repérez le nom du processus de l'application à enregistrer ou exclure, par exemple `chrome.exe` (Google Chrome), `msedge.exe` (Edge), `wmplayer.exe` (Windows Media Player), etc.
5.  À côté, le nombre affiché dans la colonne « PID » est l'identifiant de processus dont vous avez besoin.

##### **2.2.2 Paramètres de ligne de commande**

Le programme se pilote via les trois paramètres suivants :

*   `--pid <PID>` : Spécifie l'ID du processus cible. Obligatoire pour les modes `1` et `2`.
*   `--mode <MODE>` : Définit le mode d'enregistrement. Obligatoire.
    *   `0` : Mode boucle globale
    *   `1` : Mode inclusion de processus
    *   `2` : Mode exclusion de processus
*   `--path <FILEPATH>` : Spécifie le chemin complet et le nom du fichier `.wav` de sortie. Obligatoire.

##### **2.2.3 Exemples d'utilisation**

**Mode 0 : Enregistrement global (enregistrer tous les sons du système)**

*   **Scénario** : Vous souhaitez enregistrer tous les sons actuellement lus sur l'ordinateur et les sauvegarder sur le lecteur `D:\` sous le nom `system_audio.wav`.
*   **Commande** :
    ```shell
    ProcessAudioRecorder.exe --mode 0 --path D:\system_audio.wav
    ```

**Mode 1 : Mode inclusion de processus (enregistrer uniquement le son du programme spécifié)**

*   **Scénario** : Vous regardez une vidéo en ligne dans Chrome et souhaitez n'enregistrer que le son du navigateur. Via le Gestionnaire des tâches, vous voyez que le PID de `chrome.exe` est `8888`. Vous souhaitez enregistrer le fichier sur `D:\` sous le nom `chrome_audio.wav`.
*   **Commande** :
    ```shell
    ProcessAudioRecorder.exe --pid 8888 --mode 1 --path D:\chrome_audio.wav
    ```

**Mode 2 : Mode exclusion de processus (enregistrer tous les sons sauf ceux du programme spécifié)**

*   **Scénario** : Vous participez à une réunion en ligne importante tandis qu'un lecteur de musique en arrière-plan (disons PID `9999`) joue de la musique. Vous souhaitez enregistrer uniquement la réunion et les autres processus, en excluant totalement la musique.
*   **Commande** :
    ```shell
    ProcessAudioRecorder.exe --pid 9999 --mode 2 --path D:\meeting_audio.wav
    ```

##### **2.2.4 Arrêter l'enregistrement**

Une fois la commande lancée avec succès, l'enregistrement démarre et vous verrez dans la console un affichage d'état en temps réel semblable à :

```
● Recording [00:00:15] - Press Ctrl+C to stop
```

Cela affiche dynamiquement la durée d'enregistrement écoulée.

Pour arrêter l'enregistrement, assurez-vous que le focus est dans la fenêtre de console, puis appuyez sur `Ctrl + C`. Le programme réagit immédiatement, arrête proprement la capture audio, écrit toutes les données en mémoire tampon dans le fichier, corrige l'en-tête WAV puis se ferme automatiquement. Le fichier complet est enregistré au chemin indiqué.

---

### **3. Conception et implémentation**

Le cœur du programme réside dans la classe `CLoopbackCapture`. Lors du développement, la conception s'est articulée autour de plusieurs problèmes clés. Voici ces réflexions et les détails techniques concrets.

#### **3.1 Architecture globale : pourquoi découpler capture et écriture ?**

L'idée initiale était de tout faire dans une boucle simple : vérifier s'il y a des données audio, les récupérer et les écrire directement dans un fichier. Cela s'est immédiatement révélé impraticable.

Le problème est que la capture audio est une tâche extrêmement sensible au temps. Le moteur audio de Windows prépare un nouveau lot de données audio à intervalles fixes (par exemple toutes les 10 millisecondes). Le programme doit réagir dans cette fenêtre minuscule et extraire les données du tampon. Le moindre retard — quelques dizaines de millisecondes — peut faire qu'à l'arrivée du paquet suivant, le tampon n'ait pas encore été vidé, provoquant un écrasement des données (clics, craquements ou pertes de trames).

À l'inverse, l'écriture de fichier est fondamentalement une opération d'E/S. Son temps d'exécution dépend de nombreux facteurs incontrôlables : disque mécanique ou SSD, charge d'E/S du système, analyse éventuelle d'un antivirus, etc. Elle peut prendre de quelques millisecondes à plusieurs centaines de millisecondes et reste très instable.

Placer ces deux tâches dans le même thread reviendrait à faire courir un sprinteur du 100 mètres avec un sac de sable au poids imprévisible. Le résultat est évident.

La première décision architecturale clé a donc été de **séparer totalement ces deux tâches**. Le programme adopte un modèle classique de file producteur-consommateur :

1.  **Un thread « producteur »** : Ce rôle est tenu par le thread de rappel de Windows Media Foundation (WMF). Sa responsabilité est strictement unique et épurée : dès qu'il est réveillé par le système, il récupère au plus vite les données depuis la mémoire partagée du moteur audio via `m_AudioCaptureClient->GetBuffer()`, puis **déplace** immédiatement le bloc de données (un `std::vector<BYTE>`) dans une file commune en mémoire `m_AudioQueue`. Ce geste terminé, sa tâche est finie et il cède aussitôt la place en attendant le prochain réveil. Tout se passe en mémoire à très haute vitesse.

2.  **Un thread « consommateur »** : C'est un thread C++ standard (`std::thread`) créé manuellement dans `OnStartCapture`, exécutant la fonction `WriterThreadProc`. Ce thread peut adopter un rythme tranquille. Son seul travail consiste à vérifier si `m_AudioQueue` contient des données en attente ; le cas échéant, il les retire et appelle calmement `WriteFile` pour les écrire sur disque. Même si une écriture prend plus de temps, elle ne bloque jamais le producteur qui tourne à pleine vitesse.

Les deux échangent des données via la file `m_AudioQueue` et se synchronisent grâce au mutex `m_QueueMutex`, réalisant un découplage spatio-temporel parfait qui garantit la fluidité de la capture et l'intégrité des données.

#### **3.2 API centrale : explorer le « canal secret » des flux audio par processus**

La magie de l'isolation par processus ne vient pas d'une analyse complexe en temps réel des paquets audio, mais de l'utilisation de la bonne API système. Pour l'enregistrement global, nous utilisons le classique `IMMDevice::Activate` de `WASAPI` afin d'obtenir l'interface `IAudioClient` du périphérique audio par défaut. Pour isoler un processus, il faut en revanche utiliser `ActivateAudioInterfaceAsync`.

La clé de cette fonction réside dans son troisième paramètre, une structure `PROPVARIANT`, dans laquelle l'appelant passe une structure `AUDIOCLIENT_ACTIVATION_PARAMS`. Deux champs sont essentiels :
*   `ActivationType` doit être défini sur `AUDIOCLIENT_ACTIVATION_TYPE_PROCESS_LOOPBACK`.
*   `ProcessLoopbackParams.TargetProcessId` reçoit le PID du processus cible à capturer.

En appelant `ActivateAudioInterfaceAsync` avec ces paramètres, nous adressons en fait une requête spéciale au sous-système audio de Windows (`AudioSrv.dll`). En réponse, le système ne renvoie pas un point de terminaison correspondant à un périphérique physique (comme des haut-parleurs), mais **construit dynamiquement dans le noyau un point de capture virtuel associé uniquement au flux audio du processus cible**.

Toutes les données récupérées ensuite depuis ce point via `IAudioCaptureClient` constituent naturellement un flux audio pur déjà filtré par le système. L'efficacité et la stabilité de cette prise en charge native du système d'exploitation dépassent de loin toute solution applicative. Honnêtement, la première fois que j'ai réussi à l'appeler et à capturer l'audio pur d'un processus, j'ai vraiment eu l'impression d'avoir découvert un « canal secret ».

#### **3.3 Modèle asynchrone : passer de l'« attente active » à l'« événementiel »**

Une fois la méthode de récupération des données arrêtée, la question suivante était : comment savoir *quand* aller chercher les données ?

L'idée la plus naïve consiste à lancer une boucle appelant sans cesse `IAudioCaptureClient::GetNextPacketSize()` pour vérifier l'arrivée de nouvelles données, avec un court `Sleep` pour éviter de saturer le CPU. Bien que simple, cette attente active (polling) présente des défauts évidents : la durée du `Sleep` est difficile à régler — trop longue elle augmente la latence, trop courte elle gaspille le CPU.

Heureusement, WASAPI propose un modèle événementiel bien plus élégant. Dans `ActivateCompleted` et `ActivateAudioInterfaceGlobal`, nous avons mis en place ceci :
1.  D'abord, via `m_AudioClient->SetEventHandle(m_SampleReadyEvent.get())`, nous transmettons au client audio un handle d'événement noyau (`m_SampleReadyEvent`) que nous avons créé. Ainsi, chaque fois que le moteur audio prépare un nouveau lot de données, il déclenche automatiquement cet événement.
2.  Ensuite, nous utilisons la fonction `MFPutWaitingWorkItem` de Media Foundation, qui agit comme un ordonnanceur intelligent auquel nous disons : « Surveille l'événement `m_SampleReadyEvent`. Dès qu'il est signalé, affecte un thread de ton pool pour exécuter mon callback `OnSampleReady`. »
3.  L'étape cruciale est qu'une fois les données traitées dans `OnSampleReady`, tant que le programme est en cours de capture, nous **rappelons `MFPutWaitingWorkItem`** à la fin de la fonction pour renouveler l'abonnement à l'événement suivant.

La boucle est ainsi parfaitement bouclée. La plupart du temps lorsqu'il n'y a pas de données audio, aucun thread de capture n'est actif et l'utilisation CPU associée est quasi nulle. Ce n'est que lorsqu'une interruption matérielle signale de nouvelles données et que le moteur audio déclenche l'événement que notre code se réveille et s'exécute. C'est un modèle asynchrone très efficace.

#### **3.4 Pratique d'ingénierie : une macro C++ pour simplifier les callbacks COM**

Travailler avec les API bas niveau de Windows — en particulier Media Foundation — implique inévitablement de manipuler COM. Cela signifie implémenter de nombreuses interfaces de callback telles que `IActivateAudioInterfaceCompletionHandler` et `IMFAsyncCallback`. Le code académique impose une `class` séparée par interface avec implémentation complète des trois méthodes de `IUnknown` : `QueryInterface`, `AddRef` et `Release`. Le projet nécessite au moins trois objets de ce type ; tout écrire à la main produirait énormément de code répétitif ne différant que par le nom.

Je déteste personnellement écrire ce genre de code répétitif, et vous probablement aussi. Pour garder la classe principale `CLoopbackCapture` épurée, j'ai repris une astuce courante d'ingénierie C++ et défini la macro `METHODASYNCCALLBACK` dans `common.h`.

Ce n'est pas une simple substitution de texte. Lorsque nous utilisons `METHODASYNCCALLBACK(CLoopbackCapture, SampleReady, OnSampleReady)` dans `CLoopbackCapture`, le préprocesseur la développe et **définit à l'intérieur de `CLoopbackCapture` une classe imbriquée nommée `CallbackSampleReady`** qui hérite de `IMFAsyncCallback` et implémente toutes ses méthodes.

L'astuce clé repose sur la macro `offsetof`. Dans le constructeur et les méthodes de la classe imbriquée, le pointeur `this` donne l'adresse de l'objet imbriqué courant. Comme il est déclaré comme variable membre de `CLoopbackCapture`, son adresse possède un décalage fixe, calculable à la compilation, par rapport à l'objet `CLoopbackCapture` englobant. Grâce à `(Parent*)((BYTE*)this - offsetof(Parent, m_x##AsyncCallback))`, nous recalculons sûrement le pointeur vers l'objet parent et déléguons l'appel `Invoke` à la méthode membre `OnSampleReady` de la classe parente.

Une seule ligne de macro dans la classe principale remplace ainsi des dizaines de lignes de code COM répétitif tout en garantissant sûreté de typage et hautes performances.

#### **3.5 Détails de concurrence : bon usage de `std::condition_variable`**

Dans le thread consommateur `WriterThreadProc`, lorsque la file `m_AudioQueue` est vide, il faut attendre. Attendre avec une boucle comme `while(m_AudioQueue.empty()) {}` saturerait un cœur CPU à 100 %.

Nous utilisons ici `std::condition_variable` introduit en C++11 pour une attente efficace. L'appel `m_QueueCV.wait(lock, ...)` endort le thread consommateur et libère atomiquement le mutex `lock`, permettant au thread producteur d'entrer dans la section critique.

Notons le second paramètre de `wait`, l'expression lambda `[this] { return !m_AudioQueue.empty() || !m_bIsCapturing; }`. Il ne s'agit pas seulement d'une condition de réveil. Ceux qui connaissent la programmation multithread savent qu'il existe des « réveils intempestifs » (spurious wakeups), où un thread se réveille sans appel à `notify`. Sans ce prédicat lambda, un réveil intempestif ferait poursuivre le thread alors que la file est encore vide, provoquant des erreurs. Avec la lambda, à chaque réveil — normal ou intempestif — la condition est revérifiée, et `wait` ne retourne que lorsqu'elle est vraie (file non vide ou capture arrêtée). C'est un détail décisif pour la fiabilité du code concurrent.

#### **3.6 Robustesse : gestion des ressources avec WIL**

Enfin, parlons de la robustesse du code. En C++ sous Windows, la gestion des ressources est l'un des plus grands casse-têtes. Les pointeurs d'interface COM exigent `Release` et les handles noyau (`HANDLE`) exigent `CloseHandle`. Dans des fonctions complexes comportant plusieurs chemins de `return` ou pouvant lever des exceptions, oublier de libérer une ressource dans une branche arrive très vite et provoque des instabilités au bout d'un long fonctionnement.

Pour éliminer ce problème à la racine, le projet adopte intégralement la bibliothèque officielle Microsoft Windows Implementation Library (WIL). Cette bibliothèque uniquement composée d'en-têtes fournit des classes enveloppes intelligentes suivant le principe RAII (Resource Acquisition Is Initialization).

Dans le code, on trouve ainsi :
*   `wil::com_ptr_nothrow<IAudioClient> m_AudioClient;` à la place de pointeurs bruts `IAudioClient*`. À la destruction de `m_AudioClient`, son destructeur appelle automatiquement `Release()`.
*   `wil::unique_hfile m_hFile;` à la place de `HANDLE`. Lorsque `m_hFile` sort de portée, son destructeur appelle automatiquement `CloseHandle()`.
*   `wil::unique_event_nothrow m_SampleReadyEvent;` de même pour gérer les handles d'événements.

En utilisant WIL partout, nous n'avons plus aucune instruction manuelle de libération à écrire. Les mécanismes de portée et de destructeur du C++ garantissent que quelle que soit la façon dont une fonction se termine, toutes les ressources gérées sont libérées correctement et à temps. Cela rend la logique limpide, supprime les fuites de ressources et rend la programmation système bas niveau bien plus agréable.

---

### **4. Compilation et construction**

Ce projet est compilé avec Visual Studio 2022 et s'appuie sur la chaîne d'outils C++ standard ainsi que le Windows SDK.

#### **4.1 Prérequis**

*   **IDE** : Visual Studio 2022
*   **Charge de travail** : La charge de travail « Développement Desktop en C++ » (Desktop development with C++) doit être installée.
*   **Windows SDK** : Version 10.0.19041.0 ou ultérieure.

#### **4.2 Étapes de compilation**

1.  **Cloner le dépôt**
    ```bash
    git clone https://github.com/CingZeoi/AudioLoopbackRecorder.git
    ```

2.  **Ouvrir la solution**
    Ouvrez `ProcessAudioRecorder.sln` à la racine du dépôt avec Visual Studio 2022.

3.  **Restaurer les paquets NuGet**
    Le projet dépend de `Microsoft.Windows.ImplementationLibrary` (WIL), géré via NuGet. Dans l'Explorateur de solutions, faites un clic droit sur la solution `ProcessAudioRecorder` et choisissez « Restaurer les packages NuGet » (Restore NuGet Packages). Visual Studio téléchargera et configurera automatiquement les dépendances nécessaires.

4.  **Générer le projet**
    *   Dans la barre d'outils supérieure de Visual Studio, sélectionnez « Release » comme configuration de solution.
    *   Sélectionnez « x64 » comme plateforme de solution.
    *   Dans le menu principal, sélectionnez « Générer » (Build) -> « Générer la solution » (Build Solution), ou appuyez directement sur `F7`.

---

### **5. Limites actuelles et pistes d'amélioration**

L'objectif initial de ce projet était de valider la faisabilité de la nouvelle interface audio de Windows pour des scénarios précis ; l'implémentation actuelle ressemble donc davantage à un « prototype de démonstration » fonctionnel destiné à proposer une piste d'implémentation qu'à un produit fini complet. Faute de temps et de disponibilité personnelle, de nombreuses pistes d'approfondissement n'ont été qu'effleurées.

La capture audio au niveau du processus reste un besoin relativement de niche, mais elle répond à de vrais besoins critiques pour certains utilisateurs et usages. Ce programme stabilise le flux de capture principal, tout en laissant de belles perspectives d'évolution. Si ce sujet vous intéresse, voici quelques améliorations prometteuses qui n'ont pas encore été réalisées :

*   **Extension des formats de sortie**
    Actuellement le programme ne génère que des fichiers WAV non compressés. C'est le choix le plus direct pour préserver la qualité sonore, mais cela produit des fichiers volumineux. Une amélioration évidente consisterait à intégrer des bibliothèques d'encodage audio, par exemple `lame` pour le format MP3 ou `libopus` pour le format Opus, plus moderne et plus compact. Cela renforcerait nettement l'utilité pratique du programme.

*   **Amélioration de l'ergonomie**
    L'interface en ligne de commande est efficace pour les développeurs, mais pour les utilisateurs courants, devoir ouvrir le Gestionnaire des tâches à chaque fois pour chercher le PID et saisir une commande reste peu pratique. Développer une interface graphique simple abaisserait fortement la barrière d'entrée : par exemple, afficher la liste des processus émettant actuellement du son et permettre de démarrer ou d'arrêter l'enregistrement en un clic.

*   **Modularisation de la logique centrale**
    Actuellement toute la logique de capture est encapsulée dans la classe C++ `CLoopbackCapture`, conçue pour une forte cohésion et une bonne indépendance. En théorie, on pourrait la remanier légèrement pour la compiler en bibliothèque dynamique (DLL) exposant une API stable de style C. `ProcessAudioRecorder` deviendrait alors un véritable « moteur de capture audio » réutilisable depuis Python, C#, Rust ou tout langage supportant FFI.

Ce programme n'est qu'un premier pas dans cette voie. Je l'ai publié en open source en espérant offrir une piste viable et une implémentation de référence à ceux qui rencontrent des problèmes similaires. Si vous avez de nouvelles idées ou une expertise plus poussée sur un aspect, les Issues et Pull Requests sont les bienvenues !

---

### **6. Remerciements et licence**

#### **Remerciements**

Tout d'abord, merci aux ingénieurs de Microsoft d'avoir fourni sur la plateforme Windows une interface de capture audio par processus aussi puissante et bien conçue — elle est le socle de toute cette réalisation.

Merci également à l'équipe de développement de la Windows Implementation Library (WIL), dont l'excellente bibliothèque rend la programmation système Windows moderne et sûre en C++ bien plus efficace et agréable.

Au cours du développement, j'ai aussi beaucoup appris des nombreux articles techniques, documentations et discussions communautaires sur WASAPI et Media Foundation partagés en ligne — merci à tous leurs auteurs.

#### **Licence**

**Copyright (c) 2025 CingZeoi(Cirong.Zhang). All rights reserved.**

Ce projet est distribué sous **licence MIT**.

L'autorisation est accordée, gratuitement, à toute personne obtenant une copie de ce logiciel et des fichiers de documentation associés (le « Logiciel »), de traiter le Logiciel sans restriction, y compris, sans s'y limiter, les droits d'utiliser, copier, modifier, fusionner, publier, distribuer, sous-licencier et/ou vendre des copies du Logiciel, et d'autoriser les personnes à qui le Logiciel est fourni à le faire, sous réserve des conditions suivantes :

**La mention de copyright ci-dessus et le présent avis d'autorisation doivent être inclus dans toutes les copies ou parties substantielles du Logiciel.**

Ce logiciel est conçu comme un outil technique destiné à répondre à des besoins légitimes et autorisés de traitement et d'enregistrement audio.

**Il est interdit d'utiliser ce logiciel à toute fin contrevenant aux lois locales, nationales ou internationales.** Cela inclut notamment, sans s'y limiter, l'enregistrement, l'interception ou la collecte de conversations ou données audio privées sans le consentement explicite de toutes les parties concernées. L'enregistrement audio est soumis à de strictes réglementations sur la vie privée dans de nombreuses juridictions.

L'utilisateur de ce logiciel assume l'entière responsabilité de s'assurer que son utilisation respecte toutes les lois applicables en matière de protection de la vie privée et de sécurité des données. L'auteur décline toute responsabilité en cas d'utilisation abusive de ce logiciel ou de toute conséquence juridique découlant d'un tel abus. Veuillez utiliser cet outil de manière responsable dans le respect de la vie privée et des droits légitimes d'autrui.

Le logiciel est fourni « tel quel », sans garantie d'aucune sorte, expresse ou implicite, y compris, mais sans s'y limiter, les garanties de qualité marchande, d'adéquation à un usage particulier et d'absence de contrefaçon. En aucun cas les auteurs ou titulaires du droit d'auteur ne pourront être tenus responsables de toute réclamation, dommage ou autre responsabilité, que ce soit dans le cadre d'une action contractuelle, délictuelle ou autre, découlant de ou en relation avec le logiciel ou son utilisation.

---

### **7. Références**

Au cours du développement, la documentation officielle suivante de Microsoft a fourni des repères et références essentiels :

1.  **[Capturing an Audio Stream](https://github.com/MicrosoftDocs/win32/blob/docs/desktop-src/CoreAudio/capturing-a-stream.md)**
    *   Détaille le flux de base et les concepts fondamentaux de la capture de flux audio avec WASAPI.

2.  **[Loopback Recording](https://github.com/MicrosoftDocs/win32/blob/docs/desktop-src/CoreAudio/loopback-recording.md)**
    *   Explique comment réaliser l'enregistrement audio en boucle, constituant la base théorique de la fonction « Mixage stéréo ».

---

### **À propos de l'auteur :**

**Cirong Zhang (张赐荣)**, développeur malvoyant, promoteur de l'accessibilité numérique.

Engagé depuis de nombreuses années dans la recherche et la pratique de l'accessibilité Web/PC/mobile, avec une approche théorique approfondie et une solide expérience de terrain dans les solutions d'accessibilité multiplateformes.

Spécialisé dans la conception d'expérience logicielle pour les utilisateurs malvoyants, attaché à améliorer l'accessibilité des produits grâce à son expertise.
