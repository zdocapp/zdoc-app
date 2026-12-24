# Passenger

**Débogueur, profileur et Hot Reload intégrés.** L'IDE gratuit pour C# et .NET : revenez en arrière depuis n'importe quel arrêt à travers tout ce qui y a mené, lisez les valeurs de chaque ligne, modifiez le code pendant son exécution, voyez où vont le temps et la mémoire, interrogez et modifiez vos bases de données, regardez votre XAML prendre forme au fil de la saisie et déboguez chaque service d'un fichier compose ou d'une application Aspire. Votre agent de codage peut tout utiliser lui aussi. Basé sur .NET 11, il lit C# 15 et exécute pas à pas le code async au runtime tel qu'il est écrit ([.NET 11](#net-11-and-c-15)). Gratuit et open source sous licence MIT, pour Windows, macOS et Linux ([installation](#installing)), en anglais et dans dix autres langues ([dans votre langue](#in-your-language)).

<p align="center">
  <a href="https://passenger-ide.net">Site web</a> •
  <a href="https://passenger-ide.net/#download">Télécharger</a> •
  <a href="docs/release-notes/0.5.9.md">Nouveautés de la 0.5.9</a> •
  <a href="#what-it-does">Fonctionnalités</a> •
  <a href="#installing">Installation</a> •
  <a href="#your-coding-agent-using-the-ide-as-you-do">Votre agent de codage</a> •
  <a href="#building">Compilation</a> •
  <a href="CONTRIBUTING.md">Contribuer</a>
</p>

<p align="center">
  <a href="https://www.star-history.com/zaneris/passenger">
    <picture><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/badge?repo=Zaneris/passenger&type=rank"><img alt="Star History : dépôt GitHub de premier plan, classement mondial" src="https://api.star-history.com/badge?repo=Zaneris/passenger&type=rank&theme=dark"></picture>
    <picture><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/badge?repo=Zaneris/passenger&type=trending"><img alt="Star History : dépôt GitHub en tendance du jour" src="https://api.star-history.com/badge?repo=Zaneris/passenger&type=trending&theme=dark"></picture>
  </a>
</p>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/step-back-light.webp">
  <img src="site/images/step-back-dark.webp" alt="Passenger arrêté sur une exception non gérée dans une méthode C# : la carte d'exception sous la ligne qui l'a levée avec son message, Revenir à l'appel qui a levé l'exception et sa trace de pile, et en dessous la chronologie de la fenêtre Debug listant les trois appels enregistrés de la méthode avec leurs arguments et résultats, à côté des frames et des valeurs">
</picture>

Des outils comme ceux-ci se trouvent généralement dans des IDE payants ou des extensions. Dans Passenger, ils font partie de l'IDE, gratuit et open source sous MIT, pour les projets professionnels comme personnels, sans compte, sans clé de licence et sans télémétrie :

- **Débogage avec retour en arrière, actif dès la première session :** chaque programme que vous déboguez est enregistré pendant son exécution ; depuis n'importe quel arrêt, y compris une exception non gérée, vous remontez les appels qui y ont mené avec leurs valeurs et voyez quel code suivant ne s'exécutera pas.
- **Un débogueur avec Hot Reload :** vos modifications sont appliquées au programme en cours d'exécution, avec les valeurs retournées par les méthodes, Smart Step Into, des points d'instantané qui n'arrêtent pas le programme, des bibliothèques décompilées et plusieurs programmes débogués simultanément.
- **Profilage CPU et mémoire :** arbres d'appels, graphes de flammes et instantanés du tas comparés.
- **DB Deck, pour vos bases de données :** SQLite, PostgreSQL, SQL Server, MySQL, MongoDB, Redis, DynamoDB, les bases Azure et AWS et plus encore, explorées, interrogées avec autocomplétion depuis le schéma en direct et modifiées en une seule transaction.
- **Concepteurs et arborescences en direct :** un concepteur Windows Forms sous Windows dessiné par Windows Forms lui-même, des aperçus XAML pour Avalonia, WPF et .NET MAUI pendant la saisie, le Live Visual Tree de l'application en cours d'exécution (y compris WinUI) et XAML Hot Reload.
- **Couverture et tests continus :** les lignes et branches atteintes par une exécution de tests sont marquées dans la marge, et les tests concernés par votre modification sont relancés dès l'enregistrement.
- **Un IDE que votre agent IA peut piloter :** Claude Code, Codex, GitHub Copilot, Antigravity ou tout agent MCP compile, teste, débogue et profile via Passenger, et essaie l'application ou le jeu qu'il construit.
- **Requêtes en direct avec leur SQL,** N+1 signalés, et **migrations EF Core** avec correction préalable de ce qui bloquerait `dotnet ef`.
- **Débogage dans des conteneurs et sous Aspire :** chaque service .NET d'un fichier compose, d'un Dockerfile ou d'un AppHost est débogué, rechargé et profilé là où il s'exécute ; les métriques Aspire sont tracées.
- **Blazor WebAssembly, débogué dans le navigateur,** à côté du code serveur, Hot Reload gardant la page ouverte.
- **Tests en échec illustrés :** un test headless Avalonia en échec (xUnit v3) embarque une image de chaque fenêtre telle qu'elle était, dans une fenêtre Unit Tests qui exécute xUnit, NUnit, MSTest et TUnit, ainsi que GdUnit4, GUT et GoDotTest de Godot.
- **Historique local et fusion à trois voies :** chaque version de vos fichiers que Passenger a vue, et résolution des conflits Git.
- **Jeux Godot 4, en C# et GDScript :** le jeu s'exécute, se débogue, se profile et se recharge à chaud ; son C# est vérifié par rapport à ses scènes, son GDScript et ses shaders sont lus comme Godot les lit, et l'arborescence ainsi que les valeurs du jeu en cours apparaissent à côté du code.

Vous venez de Visual Studio ? Ses raccourcis sont ceux par défaut, et ceux de VS Code et IntelliJ IDEA sont accessibles d'un simple réglage, chacun selon les keymaps de Rider. Sur Mac, où Visual Studio for Mac a été retiré en août 2024, Passenger est un IDE .NET complet qui tourne nativement sur les Macs Apple Silicon et Intel.

La suite du développement se trouve dans les [jalons](https://github.com/Zaneris/passenger/milestones), y compris la version en cours. Les images présentées ici proviennent de projets d'exemple intégrés à ce dépôt, dans le thème clair ou sombre de votre système.

## Fonctionnalités

### .NET 11 et C# 15

Passenger est construit sur .NET 11 et s'exécute avec sa propre copie intégrée ; vos projets peuvent cibler .NET 8 ou ultérieur. C# 15 est compris tel quel : une union est colorée à sa déclaration et affichée dans le débogueur comme la valeur qu'elle contient, les arguments `with(…)` d'une expression de collection se compilent sans erreur d'aperçu, et les fichiers projet complètent `net11.0` et `LangVersion` 15. Le code compilé avec l'async au runtime de .NET 11 s'exécute pas à pas tel que vous l'avez écrit : Step Over sur un `await` s'arrête à la ligne suivante de la méthode dès qu'elle reprend, quel que soit le thread, et Step Out s'arrête dans l'appelant qui l'attendait en affichant la valeur retournée. Les métriques en direct, la fenêtre Requests et la télémétrie d'un agent lisent un programme .NET 11 dès son démarrage (un programme plus ancien attend d'abord quelques secondes), et un instantané mémoire lit son tas. Avec Hot Reload, les pages ouvertes d'une application web déboguée suivent vos modifications grâce au rafraîchissement navigateur du SDK .NET 11, la fenêtre Migrations exécute `dotnet ef` d'EF Core 11 avec les valeurs par défaut de `.config/dotnet-ef.json`, et un projet compilé pour .NET 10 et .NET 11 exécute ses tests sous chacun d'eux. Si vous ouvrez un projet .NET 11 sans son SDK, Passenger indique celui qui manque et le prend en charge dès son installation.

### Débogage

Chaque programme que vous déboguez est enregistré en cours d'exécution, sans rien activer : à chaque arrêt, y compris sur une exception non gérée, Step Back et Step Forward parcourent les appels effectués par votre code avec leurs arguments, valeurs de retour et exceptions, en suivant les méthodes asynchrones entre threads, et la Timeline liste chaque appel de la méthode courante. L'enregistreur tourne à l'intérieur de votre programme et n'interrompt rien (environ 0,27 µs par appel enregistré), et Settings permet de le désactiver lorsque même cela compte ([ce qui est enregistré et son coût](docs/breakpoints.md#recorded-calls)). À chaque arrêt, l'éditeur grise le code suivant que les valeurs indiquent comme non exécuté, avec les valeurs que prendront ses variables locales, y compris dans les méthodes asynchrones ; un point d'instantané capture la pile et les valeurs d'un programme en cours à une ligne sans l'arrêter.

Le débogueur propre à Passenger (initié à partir de SharpDbg et ICorDebugSharp, sur ICorDebug) : points d'arrêt conditionnels, compteurs d'occurrences et messages de journalisation, points d'arrêt sur exception, pas à pas dans le code asynchrone (y compris l'async au runtime de .NET 11), Smart Step Into, valeurs retournées par les méthodes, Run to Cursor et Set Next Statement, espions et évaluation, et valeurs utilisées sur chaque ligne affichées juste après. Plusieurs programmes se déboguent simultanément, chacun dans son onglet. Une frame d'une bibliothèque sans symboles affiche son code décompilé. Les points d'arrêt de données fonctionnent sous Windows x64, là où le runtime les prend en charge.

Modifiez le code pendant le débogage et Hot Reload l'applique au programme, en pause ou en cours d'exécution. Une modification impossible à appliquer apparaît dans Problems avec la raison, et par défaut le programme redémarre pour l'intégrer. Sans le débogueur, Hot Reload passe par `dotnet watch`.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/debugger-light.webp">
  <img src="site/images/debugger-dark.webp" alt="Arrêté sur un point d'arrêt : les valeurs après les lignes, et les frames et variables de la fenêtre Debug">
</picture>

Run | Attach to Process (Ctrl+Alt+P, ⌘⌥P sur Mac) liste les programmes .NET sur votre machine et dans chaque conteneur actif, et débogue celui que vous choisissez comme si Passenger l'avait lancé ; Reattach to Process (Alt+Shift+P) se rattache au dernier. Sur Mac, aucune configuration n'est nécessaire : pas d'accès Developer Tools, pas d'entitlement de débogage, pas de signature. Le débogueur atteint le runtime du programme via des tubes dans votre dossier temporaire ; le programme doit donc tourner sous votre utilisateur, avec votre `TMPDIR` et sans `DOTNET_EnableDiagnostics` fixé à 0. .NET Framework et Mono ne sont pas pris en charge par Passenger.

Les composants WebAssembly d'une application Blazor Web App se déboguent dans le navigateur comme son code serveur : points d'arrêt, pas à pas, frames et valeurs, dans Chrome, Edge ou un autre navigateur Chromium, via le proxy de débogage navigateur propre à .NET, y compris sous Aspire et dans des conteneurs. Avec Hot Reload, la modification d'un composant apparaît immédiatement et une feuille de style enregistrée s'applique sans rechargement.

### Profilage

Un profileur par échantillonnage sur l'EventPipe du runtime, dès la première instruction d'un programme ou attaché à un programme déjà en cours : arbre d'appels, points chauds, graphe de flammes, allocations et ramasse-miettes, filtrables sur n'importe quel segment de la chronologie. Un instantané mémoire compte le tas par type, avec la taille retenue de chaque objet et les chemins les plus courts qui le maintiennent en vie ; deux instantanés comparés indiquent quels objets sont nouveaux, lesquels ont été libérés et lesquels ont survécu.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/profiler-light.webp">
  <img src="site/images/profiler-dark.webp" alt="Un profil d'exécution : sa chronologie au-dessus de l'arbre d'appels">
</picture>

### Concepteurs et XAML

Les fichiers `.axaml` bénéficient de la même aide que C#, à partir des assemblys du projet et du compilateur et prévisualiseur d'Avalonia : autocomplétion des contrôles, propriétés, valeurs, ressources, sélecteurs et chemins de liaison vérifiés par rapport à `x:DataType`, erreurs du compilateur XAML sur leurs lignes, Go to Declaration vers C#, renommage bidirectionnel entre C# et XAML, Extract Resource et Extract Style, et création d'une propriété, commande ou convertisseur manquant depuis son lieu d'utilisation. XAML Preview dessine le fichier à côté pendant la saisie, et l'espace de travail XAML place le fichier, son aperçu et l'arborescence de l'application en cours côte à côte avec une sélection partagée. Un fichier XAML enregistré est appliqué à l'application Avalonia ou WPF active via XAML Hot Reload.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/xaml-light.webp">
  <img src="site/images/xaml-dark.webp" alt="Un fichier .axaml Avalonia avec l'autocomplétion XAML ouverte, et XAML Preview qui le dessine à côté de l'éditeur">
</picture>

En déboguant une application Avalonia, le Live Visual Tree affiche ses contrôles tels qu'ils sont et la fenêtre Properties celui que vous sélectionnez : origine de chaque valeur de propriété et raison pour laquelle chaque style s'applique ou non, tandis que le XAML affiche la valeur de chaque liaison après sa ligne. Les points d'arrêt peuvent être placés sur un élément, un de ses attributs ou le prochain changement d'une propriété, et une liaison en échec apparaît dans Problems avec un correctif pouvant arrêter le débogueur comme une exception. Le profileur trace les frames d'une application Avalonia, et un test Avalonia.Headless en échec (xUnit v3) embarque une image de chaque fenêtre telle qu'elle était.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/live-tree-light.webp">
  <img src="site/images/live-tree-dark.webp" alt="Débogage d'une application Avalonia : le Live Visual Tree avec les détails d'un élément et les valeurs de liaison après les lignes XAML">
</picture>

Les projets WPF bénéficient de la même aide XAML sur tous les systèmes, avec vérification des chemins de liaison par rapport au contexte de données de conception. Sous Windows, XAML Preview dessine les fichiers WPF, et le Live Visual Tree d'une application WPF déboguée montre la provenance de chaque valeur ainsi que les styles et déclencheurs qui l'ont définie, avec Break When Value Changes et les liaisons en échec. Ailleurs, un projet WPF ou Windows Forms se compile pour l'aide au code et indique qu'il ne s'exécute que sous Windows.

Sous Windows, la conception d'un formulaire Windows Forms s'affiche à côté de son code, dessinée par Windows Forms lui-même au fil de la saisie : glissez des contrôles depuis la Toolbox, placez-les, ancrez-les et amarrez-les, modifiez leurs propriétés et événements, et chaque modification est écrite dans le `.Designer.cs` comme le fait le concepteur Windows Forms, en une seule étape d'annulation. Le XAML WinUI est complété et vérifié pendant la saisie (`{x:Bind}` par rapport au code de la page), et ses applications empaquetées ou non s'exécutent et se déboguent avec Hot Reload. Une page .NET MAUI se prévisualise en format téléphone, tablette ou bureau sur tous les systèmes, redessinée dès que vous modifiez une vue qu'elle inclut, et XAML Hot Reload l'atteint sur un appareil ou émulateur Android, un simulateur iOS ou le Mac. La [page des concepteurs](https://passenger-ide.net/designers) du site web présente le reste.

### Conteneurs et Aspire

Chaque fichier compose (avec son override), chaque projet disposant d'un Dockerfile ou demandant son image au SDK .NET, chaque `.dcproj` et chaque AppHost Aspire devient une configuration d'exécution dès l'ouverture de la solution, et chaque service .NET qu'il contient tourne sous le débogueur, Hot Reload et le profileur. Passenger s'appuie sur votre commande `docker` et tout ce que son contexte atteint : Docker Desktop, Colima, OrbStack, Rancher Desktop, Podman ou un moteur distant. Par défaut, il compile lui-même les services .NET et les exécute depuis leur build, de sorte qu'une modification de code n'impose aucune reconstruction d'image et que Rerun ne redémarre que les services modifiés. Debug met chaque service en attente au démarrage et s'attache dans son conteneur ; un service peut être débogué, redémarré ou profilé pendant que les autres continuent de tourner. New Solution et New Project génèrent le Dockerfile, le fichier compose ou l'AppHost d'un nouveau service, prêt à être lancé ou débogué.

La fenêtre Containers liste les projets Compose avec leurs services, ainsi que tous les autres conteneurs, images, volumes et réseaux, avec leurs journaux, statistiques, fichiers et détails. Les Dockerfiles et fichiers compose bénéficient de serveurs de langage, des vérifications BuildKit et de la lecture native de Compose au fil de la saisie. Publish publie l'image de conteneur du SDK avec plusieurs tags et plateformes, et les vulnérabilités connues d'une image s'affichent via votre propre Docker Scout à la demande.

L'orchestrateur d'Aspire demande à Passenger de démarrer chaque ressource projet d'un AppHost. La fenêtre Aspire affiche les ressources avec leur état, santé et adresses, leurs consoles, journaux et traces, leurs références et attentes dans les deux sens, les graphiques de métriques de chacune et l'AppHost sous forme de graphe ; les conteneurs créés suivent son cycle d'exécution. Un service lisant une chaîne de connexion que son AppHost ne fournit pas est signalé, avec un correctif ajoutant `WithReference`.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/aspire-light.webp">
  <img src="site/images/aspire-dark.webp" alt="Un AppHost Aspire débogué dans Passenger : le service API arrêté sur un point d'arrêt avec ses valeurs après les lignes, un onglet Debug par service et la fenêtre Aspire affichant les deux services actifs avec les détails de l'API">
</picture>

### Applications web et leurs données

La fenêtre Requests affiche chaque requête servie par une application web active et les commandes de base de données exécutées, avec leurs temps et lignes, en signalant les requêtes N+1 ou lentes, pour Run, Debug et Profile ainsi que pour les services d'un compose ou d'un AppHost : Passenger lit les événements natifs d'ASP.NET Core et d'EF Core uniquement lorsque vous regardez. La fenêtre Migrations liste les migrations de chaque DbContext et leur présence dans la base, dans l'environnement choisi (celui de l'exécution, Staging ou un nom saisi), et corrige ce qui bloquerait `dotnet ef` (l'outil, le paquet Design, un fournisseur obsolète) avant son lancement. La fenêtre Endpoints liste les requêtes de vos fichiers `.http` et les routes de chaque projet web, lues dans le code sans build, et génère des requêtes depuis le document OpenAPI de l'application. Activez Collect logs and traces pour voir les journaux et traces OpenTelemetry d'une exécution à côté de sa console.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/requests-light.webp">
  <img src="site/images/requests-dark.webp" alt="La fenêtre Requests de Passenger suivant l'API ASP.NET Core d'une application Aspire en cours d'exécution, sous le gestionnaire d'API minimale qui parcourt les plantes : chaque requête GET /plants/thirsty est marquée N+1, et sa requête SQL répétée marquée ×6 avec ses lectures et temps">
</picture>

### DB Deck

DB Deck rassemble les outils de base de données de Passenger : SQLite, PostgreSQL, SQL Server, MySQL et MariaDB, DuckDB, ClickHouse, Snowflake, Redshift et IBM Netezza, les bases Azure avec Entra ID et celles d'AWS avec IAM ou Secrets Manager, ainsi que Cosmos DB, MongoDB, Redis, DynamoDB et Cassandra, chacun via un pilote embarqué dans Passenger. Il détecte les connexions déjà utilisées par votre application, ses user secrets et son exécution Compose ou Aspire, et ne se connecte que sur demande ; SQLite et DuckDB, qui s'exécutent dans Passenger, n'accèdent à aucun fichier hors du dossier ouvert. Parcourez un schéma, écrivez du SQL avec autocomplétion depuis la base en direct, modifiez les lignes dans une grille et validez-les en une transaction, lisez les plans d'exécution, comparez des schémas, tracez un diagramme et connectez-vous via SSL ou un tunnel SSH. La [page DB Deck](https://passenger-ide.net/databases) du site web détaille le reste.

Pour Azure SQL, choisissez SQL Server et, sous Cloud sign-in, Microsoft Entra ID. Connect et Test Connection ouvrent votre navigateur lorsque vous devez vous connecter, dans le tenant de votre serveur, puis reprennent automatiquement. Votre connexion est conservée dans le trousseau d'identifiants du système, jamais dans un fichier.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/db-deck-light.webp">
  <img src="site/images/db-deck-dark.webp" alt="DB Deck dans Passenger : la base SQLite de l'API, détectée depuis la chaîne de connexion de appsettings.json, ouverte dans l'arborescence à droite avec ses tables Plants et Waterings, et les lignes de la table Plants dans une grille parmi les onglets de l'éditeur avec des outils pour ajouter, supprimer, filtrer et valider">
</picture>

### Godot 4

Un jeu Godot 4, en C# ou uniquement en GDScript, s'exécute, se débogue, se profile et se recharge à chaud avec le Godot défini dans Settings | Languages and Frameworks | Godot ou détecté automatiquement. Un point d'arrêt en C# ou GDScript met le jeu en pause et un script enregistré s'y recharge ; Run Current Scene lance la scène ouverte, Run Another Copy ouvre jusqu'à 16 instances pour le multijoueur, et sous Windows, macOS et Linux avec X11 le jeu peut s'afficher dans un volet à côté de son code. New Project crée un jeu, Publish l'exporte via ses préréglages et `project.godot` s'ouvre comme une page de réglages.

Le C# du jeu est vérifié par rapport à ses scènes : chemins et types `GetNode<T>`, chemins `res://` et `uid://`, valeurs `[Export]`, signaux et gestionnaires, et toute chaîne reconnue par Godot (actions d'entrée, groupes, animations, autoloads, paramètres de shader, traductions, calques, éléments de thème) bénéficient de l'autocomplétion, de la vérification et du renommage ; une scène que Godot ne chargerait pas est signalée avec des correctifs. GDScript est lu par le portage Passenger de l'analyseur syntaxique et sémantique de Godot : avertissements et erreurs de Godot avec leurs correctifs, autocomplétion, survol, Find Usages, refactorisations couvrant C# et les scènes, et Reformat Code selon le guide de style de Godot, le plus souvent sans lancer Godot. Les shaders sont vérifiés comme par le compilateur de Godot, toutes erreurs et alertes confondues.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/gdscript-light.webp">
  <img src="site/images/gdscript-dark.webp" alt="Un GDScript dans Passenger avec l'aide au code ouverte et un avertissement Godot dans ses propres termes, sans éditeur Godot lancé">
</picture>

Pendant l'exécution du jeu, le Live Visual Tree affiche son arbre de scènes et ses valeurs, modifiables en direct et conservées dans la scène, avec sélection de nœud par clic dans le jeu ; les valeurs des membres apparaissent après leurs lignes et les erreurs y restent épinglées après l'arrêt. Un profil regroupe les fonctions GDScript et les temps de frame Godot aux côtés du C# dans un même arbre d'appels. Les tests GdUnit4, GUT et GoDotTest s'exécutent et se déboguent dans la fenêtre Unit Tests. L'extension Passenger pour l'éditeur Godot débogue dans Passenger le jeu lancé par le bouton Play de Godot, et Passenger devient l'éditeur de scripts de Godot en une étape. La [page Godot](https://passenger-ide.net/godot) du site web présente le reste.

### L'éditeur et C#

Un contrôle de texte maison bâti sur un rope immuable : curseurs multiples, pliage, retour à la ligne souple, Extend Selection, modèles live, postfix et surround, inlay hints, et divisions/onglets dans des fenêtres distinctes ; chaque frappe ne coûte que ce qui change, pas la taille du fichier. C# s'appuie sur Roslyn : diagnostics, autocomplétion, correctifs rapides par ampoule, refactorisations (Change Signature, Extract Interface, Move, Pull Members Up, Safe Delete, etc.), Go to Declaration, Implementation et Base Symbols, Find Usages, hiérarchies d'appels et de types, et sources décompilées de bibliothèques ; Problems liste l'ensemble de la solution sans build. Cliquez sur l'échantillon de couleur devant une couleur en C#, XAML ou CSS pour en choisir une autre. Un programme en fichier unique (`dotnet run app.cs`) s'ouvre comme un projet dédié, et un filtre de solution (`.slnf`) charge uniquement les projets qu'il nomme. Le mode Vim est à un réglage près.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/editor-light.webp">
  <img src="site/images/editor-dark.webp" alt="Éditeur C# de Passenger : autocomplétion ouverte après un point, inlay hints et barres de modification des lignes non validées">
</picture>

Les fichiers Razor et Blazor bénéficient conjointement de l'aide C# et HTML, et un attribut `class` se complète depuis toutes les feuilles de style utilisées par la page. Les fichiers projet complètent propriétés, éléments et versions de paquets avec leur valeur évaluée, et Reformat Code les met en forme — tout comme `NuGet.config` et tout autre XML — selon votre `.editorconfig`. JavaScript, TypeScript, HTML, CSS, JSON, Dockerfiles et YAML passent par leurs serveurs de langage sur Node.js ou Bun, avec ESLint, Prettier, Oxlint, Oxfmt et Biome du projet pour vérifier, corriger et formater selon les règles locales. Passenger propose treize thèmes propres, tous en version sombre et claire sauf trois, et chaque fichier a une icône assortie à la palette du thème.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/themes-light.webp">
  <img src="site/images/themes-dark.webp" alt="La fenêtre de Passenger changeant de thème toutes les deux secondes, chacun nommé dans sa barre de titre : Passenger, Cubicle, Harbour, Sorbet, Nocturne, Saffron, Bonbon, Ledger, Slate, Orbit, Nightjar, Moss et Phosphor, la page claire passant sur Nocturne, Slate et Nightjar, qui sont uniquement sombres">
</picture>

### Dans votre langue

Passenger parle allemand, français, espagnol, italien, portugais brésilien, turc, chinois simplifié, japonais, hindi et pendjabi ainsi qu'anglais, en suivant la langue de votre système ou celle choisie dans Settings | General | Language, avec bascule immédiate sans redémarrage. Les nombres, dates, tris et recherches suivent aussi la langue, et les erreurs .NET courantes s'y affichent. Les traductions ont été réalisées par machine et restent signalées comme telles jusqu'à ce qu'une personne parlant la langue les relise, comme c'est le cas pour l'allemand en ce moment ; [docs/translating](docs/translating/README.md) explique comment en améliorer une.

### Et tout le reste

- **Git :** fenêtre Commit, journal avec graphe de branches, diffs côte à côte avec mots modifiés surlignés, blame, barres de modification permettant d'annuler un changement, historique d'un fichier, d'un dossier ou d'une sélection, stashes, résolution de conflits par fusion à trois voies, et commits signés SSH, GPG ou X.509 avec chaque signature affichée dans le journal.
- **Recherche :** Search Everywhere, Go to File, Go to Symbol et Find Action, Find and Replace in Files, Find Usages et Show Usages, Recent Files et Recent Locations, signets et File Structure ; un clic avec modificateur ou bouton souris dédié déclenche l'action associée.
- **Build, exécution et publication :** une vue Solution telle qu'évaluée par MSBuild, des builds avec erreurs dans Problems, des configurations issues de vos profils de lancement, des consoles dont les frames de pile renvoient à leurs lignes, et Publish vers un dossier, une image de conteneur ou les éditeurs et étapes de déploiement propres à un AppHost Aspire.
- **Tests unitaires :** xUnit, NUnit, MSTest et TUnit via VSTest ou Microsoft.Testing.Platform, ainsi que GdUnit4, GUT et GoDotTest d'un jeu Godot, détectés dans le code avant tout build, ceux de bUnit dans les fichiers `.razor` aussi, tout test déboguable et derniers résultats conservés entre redémarrages ; Run with Coverage marque les lignes couvertes et les tests continus relancent ceux affectés par vos modifications dès l'enregistrement.
- **NuGet :** les flux de votre `nuget.config`, installation, mise à jour et suppression de paquets, gestion centrale des paquets et signalement des versions vulnérables avec la plus basse version corrective.
- **Historique local, terminal, tableaux et aperçus :** chaque version de vos fichiers vue par Passenger ; émulateur de terminal intégré ; fichiers CSV, TSV, Excel, `.resx` et XLIFF affichés en tableaux ; aperçu des images, polices, SVG et HTML.
- **Mises à jour** automatiques sous Windows, macOS et Linux, affichant ensuite les nouveautés.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/git-light.webp">
  <img src="site/images/git-dark.webp" alt="Le journal de la fenêtre Git avec son graphe de branches et les détails d'un commit">
</picture>

## Installation

[passenger-ide.net](https://passenger-ide.net/#download) propose le téléchargement pour chaque système :

- **macOS :** une image disque pour Mac Apple Silicon ou une pour Mac Intel. Glissez Passenger dans Applications. Pour sa commande, choisissez Tools | Add the passenger-ide Command… : cela crée le lien `~/.local/bin/passenger-ide` sans droits administrateur et, si `~/.local/bin` manque à votre `PATH`, l'ajoute au fichier de démarrage de votre shell (`~/.zshrc` pour zsh) en précisant lequel avant de demander. Tools | Remove the passenger-ide Command… retire le lien. Ou installez via Homebrew avec `brew install passenger-ide`, qui place également `passenger-ide` dans votre `PATH`.
- **Windows :** un installateur x64 ou Arm64 qui s'installe pour votre seul utilisateur, sans droits administrateur, et ajoute `passenger-ide` à votre `Path` ; la désinstallation le retire. Un terminal ouvert après l'installation le trouve immédiatement ; un terminal déjà ouvert conserve son ancien `Path`, ouvrez-en donc un nouveau. Ou installez via WinGet (`winget install PassengerIDE.Passenger`), qui lance le même installateur.
- **Linux :** une archive x64 ou Arm64. Décompressez-la et exécutez `install.sh`, pour vous seul ou avec `--system` pour tous, ce qui lie `passenger-ide` dans `~/.local/bin` (`/usr/local/bin` pour tous). Sa [page Linux](https://passenger-ide.net/linux) énumère les bibliothèques requises ; `install.sh` indique le paquet de polices de votre distribution si aucune police n'est détectée et rafraîchit le cache fontconfig si besoin.
- **Portable :** un zip pour Windows (x64 ou Arm64) ou macOS (Apple Silicon ou Intel), ou l'archive Linux. Décompressez-le n'importe où, y compris sur une clé USB, et créez un dossier `data` dans le dossier Passenger : cette copie y stocke ses paramètres, sa disposition, ses dossiers de confiance et son historique, jamais dans vos dossiers personnels, et signale les nouvelles versions sans s'auto-remplacer.

Dans un terminal, `passenger-ide [folder, solution or file]` l'ouvre dans Passenger (en le transmettant à l'instance déjà ouverte le cas échéant), et `passenger-ide . --file Program.cs --caret 12:5` ouvre un fichier du dossier à une ligne précise. `passenger-ide --worktree NAME`, exécuté dans un dépôt Git, ouvre son worktree sur la branche ou dans le dossier nommé NAME, avec la solution affichée dans une fenêtre du dépôt, comme Open Worktree…. La commande est identique sur tous les systèmes et ne s'appelle jamais `passenger`, réservé à Phusion Passenger.

Une copie installée via l'installateur, l'image disque ou `install.sh` se met à jour automatiquement puis affiche les nouveautés. Passenger nécessite :

- **un SDK .NET** pour les projets que vous ouvrez (.NET 8 ou ultérieur), servant à les compiler et les exécuter. En cas d'absence, Passenger indique celui qui manque ; son serveur de langage, hôte projet et débogueur utilisent le .NET embarqué quelle que soit votre machine ;
- **Git**, pour le contrôle de version ;
- **Node.js**, ou **Bun** pour un dossier qui l'utilise, pour JavaScript, TypeScript, HTML, CSS, JSON, Dockerfiles et YAML ; C#, XAML, GDScript et les shaders s'en passent ;
- pour les jeux Godot, **Godot 4** (sa version .NET pour C#), détecté via `GODOT`, le `PATH` ou vos applications, ou défini dans Settings | Languages and Frameworks | Godot ; Passenger est testé avec Godot 4.7 et 4.8 ;
- pour le débogage WebAssembly de Blazor, **Chrome, Edge ou un autre navigateur Chromium** ;
- pour les conteneurs, **un moteur exécutant des conteneurs Linux** (Docker Desktop, Colima, OrbStack, Rancher Desktop, Podman ou un moteur distant).


## Votre agent de codage utilisant l'IDE comme vous

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/agent-light.webp">
  <img src="site/images/agent-dark.webp" alt="Un agent dans le terminal de Passenger pilotant l'application Avalonia en cours de construction via MCP : il démarre l'application sous le débogueur, trouve son bouton Water, clique dessus et lit l'humidité des plantes, tandis que le Live Visual Tree affiche le bouton cliqué, désormais focalisé">
</picture>

Connectez un agent de codage IA tel que Claude Code, Codex, GitHub Copilot ou Antigravity à Passenger et il travaille à travers l'IDE, pas seulement vos fichiers. Il trouve les déclarations et utilisations, lit les avertissements, renomme, corrige et formate le code comme le fait l'IDE. Il compile, exécute et teste, pose des points d'arrêt, avance pas à pas, lit et modifie les variables, applique Hot Reload et profile une exécution. Il démarre, débogue et arrête un service compose ou une ressource Aspire et lit ses journaux, traces et métriques ; il lit les routes et requêtes en direct d'une application web, exécute les migrations EF Core, valide des commits, résout des conflits et ajoute des paquets. Lorsque le programme est une application Avalonia, un jeu Godot ou une application WPF sous Windows, il le voit et le pilote comme un testeur humain, sans prendre votre focus ni votre curseur, et via l'extension Passenger il modifie des scènes dans votre éditeur Godot (chaque changement formant une étape d'annulation Godot). Au moment de la connexion, Passenger lui indique quel outil fait quoi, vous n'avez donc rien à expliquer.

Deux modes d'entrée existent, chacun via une option sur l'exécutable de Passenger :

- **`--mcp-attach`** rejoint la fenêtre ouverte sur le dossier dans lequel travaille l'agent, ou sur un dossier qu'il contient (`--mcp-attach PID` cible une fenêtre précise), de sorte que ses points d'arrêt et arrêts apparaissent dans votre éditeur et ses exécutions dans votre fenêtre Run ; il ne met jamais la fenêtre au premier plan. Son premier appel ouvre le dossier dans Passenger (en le démarrant si besoin), et il ne rejoint jamais la fenêtre d'un dossier sans rapport.

  La fenêtre vous demande l'autorisation avant d'admettre un agent (Allow, Don't allow ou Always for this folder), sauf si Settings | Agents | Enable MCP Server est activé. Elle redemande avant chaque appel d'un outil modifiant quelque chose, dans votre langue : Allow Once pour cet appel, Allow until Close pour cet outil jusqu'à ce que vous fermiez la fenêtre ou y ouvriez un autre dossier, ou Allow Always pour cet outil dans ce dossier, que Settings | Agents peut retirer. Un agent s'apprêtant à effectuer plusieurs modifications peut demander une seule fois pour tous les outils : Allow Once vaut alors jusqu'à sa déconnexion, et Deny maintient la demande pour chaque outil. Une question sans réponse après deux minutes revient à l'agent comme non répondue.
- **`--mcp FOLDER`** lance un Passenger dédié à l'agent, sans fenêtre, sur un dossier ou une solution, pour un travail autonome. Il ne pose aucune question et convient donc aux agents qui travaillent en votre absence.

Les assistants d'un même agent qui partagent sa connexion peuvent chacun travailler dans leur propre worktree Git : une question qui nomme un fichier ou un dossier d'un autre worktree du dépôt reçoit une réponse sur le code de ce worktree, par un Passenger sans fenêtre qui s'arrête dès que plus personne ne l'interroge pendant un moment, ou par votre propre fenêtre si vous en avez une ouverte dessus. À côté de vous, il lit seulement : une modification y nécessite une de vos fenêtres sur ce worktree pour vous demander l'autorisation. Un build ou une exécution de tests porte toujours sur le dossier ouvert, et le dit.

Passenger détecte les agents IA installés sur votre ordinateur et propose une fois de les connecter en un clic, pour ce projet ou globalement ; Settings | Agents liste chacun avec Connect et Disconnect et montre d'abord exactement ce qui change. Pour une configuration manuelle, la même page fournit le réglage de chaque agent avec le chemin prérempli et un bouton Copy, et la [page des agents](https://passenger-ide.net/agents#setup) du site web propose les mêmes configurations : Claude Code, Claude Desktop, Codex, GitHub Copilot, Antigravity, Grok Build, OpenCode, Pi et T3 Code. Passenger se trouve à `/Applications/Passenger.app/Contents/MacOS/Passenger` sur Mac, `%LOCALAPPDATA%\PassengerIDE\current\Passenger.exe` sous Windows et `~/.local/bin/passenger-ide` sous Linux (`/usr/local/bin/passenger-ide` en installation système). Un fichier `.mcp.json` à la racine du dépôt le fournit à toute l'équipe utilisant Claude Code ou GitHub Copilot :

```json
{
  "mcpServers": {
    "passenger": {
      "command": "/Applications/Passenger.app/Contents/MacOS/Passenger",
      "args": ["--mcp-attach"]
    }
  }
}
```

Ou ajoutez-le pour vous-même :

```sh
# Claude Code
claude mcp add passenger -- /Applications/Passenger.app/Contents/MacOS/Passenger --mcp-attach
# Codex CLI
codex mcp add passenger -- /Applications/Passenger.app/Contents/MacOS/Passenger --mcp-attach
```

Un appel long (build, tests, session de débogage attendant un arrêt) informe l'agent de son avancement toutes les 10 secondes lorsqu'il demande la progression. Avec Settings | General | Diagnostics | Trace protocol messages activé, `mcp.log` dans le dossier des journaux consigne chaque appel, ce qu'il a attendu et pendant combien de temps.

Le [`.mcp.json`](.mcp.json) de ce dépôt exécute [`tools/mcp.sh`](tools/mcp.sh), le même script que `just mcp` : le dernier build Debug avec `--mcp` sur ce dossier, lancé depuis un clone du build afin que recompiler Passenger ne modifie jamais les fichiers sous l'IDE de l'agent.

## Compilation

La compilation nécessite le SDK .NET 11 (11.0.101 ou un SDK 11.0 plus récent, comme l'indique [`global.json`](global.json)) et `just`, le lanceur de commandes. Les tests nécessitent en plus :

- **le SDK .NET 10** en parallèle, car les programmes débogués par les tests du débogueur ([`tests/Debuggees`](tests/Debuggees)) et la plupart des projets générés par les tests tournent sur .NET 10 ;
- **Git**, utilisé par l'IDE pour ses fonctions Git et par les tests ;
- sous Linux, **les bibliothèques X11 et fontconfig** listées sur la [page Linux de Passenger](https://passenger-ide.net/linux), que les tests headless utilisent aussi pour le rendu du texte ;
- **Node.js**, pour les tests des langages web (ignorés avec motif s'il est absent) ;
- **un moteur exécutant des conteneurs Linux** (Docker Desktop, Docker Engine, Colima, OrbStack), pour les tests de conteneurs (ignorés avec motif s'il est absent).

**Python 3** exécute `just test` et les recettes écrivant ou vérifiant des fichiers générés (`just icons`, `just file-icons`, `just themes`, `just unicode-widths`, `just notices`, `just test-times`) ainsi que certaines recettes macOS (`just app-icon`, `just package-mac`, `just site-shots`). Pour utiliser votre build, Passenger a les mêmes prérequis qu'une version publiée ([installation](#installing)).

```sh
just build                 # Debug build; warnings are errors
just run [PATH]            # run it on a folder or solution (--theme dark|light, --look passenger, cubicle, harbour… or SOURCE::NAME)
just test [FILTER]         # every test, the IDE driven whole on Avalonia's headless platform, or those matching;
                           # the results in artifacts/test-results
just screenshot shell.png  # draw the main window to a PNG off-screen (--size 1600x1000 --scale 2)
just mcp [FOLDER]          # Passenger as an MCP server over a folder, from a clone of the last build
just publish osx-arm64     # a self-contained Release build (osx-x64, win-x64, win-arm64, linux-x64, linux-arm64 too)
just package-mac           # the macOS disk image, Apple Silicon (or osx-x64, Intel); signed with
                           # PASSENGER_SIGN_IDENTITY, else ad hoc
just package-win win-x64   # the Windows installer (or win-arm64), unsigned unless tools/package-win.sh's variables sign it
just package-linux         # the Linux archive with its install.sh (linux-x64, or linux-arm64), as site/linux.html uses it
just container-tools       # the tools Passenger debugs and profiles with inside a Linux container, where a build finds them
just notices               # fail naming any package THIRD_PARTY_NOTICES.md does not name
```

Chaque recette définit `AVALONIA_TELEMETRY_OPTOUT=1`. Sans cela, la tâche de build d'Avalonia (Avalonia.BuildServices, embarquée par chaque paquet Avalonia) envoie à AvaloniaUI un rapport à chaque build : identifiant machine conservé, empreintes des noms de machine, d'utilisateur et de projet, système, IDE et CI. Elle ne lit ce refus que depuis l'environnement ; définissez donc la variable vous-même hors de `just` (`dotnet build`, un IDE, etc.).

Les paquets proviennent exclusivement de nuget.org (`nuget.config`), aux versions et contenus figés dans le `packages.lock.json` de chaque projet, et sous Windows et Linux uniquement tels que signés par nuget.org (NuGet ne vérifie pas les signatures sous macOS). Une restauration locale met à jour le fichier lock lors de l'ajout ou modification d'un paquet ; validez-le avec le changement, car la CI restaure uniquement ce que listent les fichiers lock.

Le site web se trouve dans [`site/`](site), en HTML et CSS simples générés par `just site` depuis [`site-src/`](site-src) (pages Astro écrites une fois en composants Svelte, textes par langue depuis `tools/site-words`), déployé sur [passenger-ide.net](https://passenger-ide.net) lors d'un lancement manuel du workflow Site.

## Contribuer

Signaler un problème est ce qui aide le plus. [`CONTRIBUTING.md`](CONTRIBUTING.md) explique comment procéder, quelles issues accueillent volontiers une pull request (`help wanted`) et ce qu'il faut pour travailler sur Passenger.

## Licence

MIT (`LICENSE`). Le code et les ressources tiers conservent leurs propres licences, listées dans `THIRD_PARTY_NOTICES.md`.
