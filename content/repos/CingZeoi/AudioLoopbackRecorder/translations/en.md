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

## Process-Isolated Audio Loopback Recorder
A simple console program written in C++ that can internally record audio emitted by a specific process (or exclude a specified process), while also supporting traditional global mix recording—implemented entirely with native Windows APIs and requiring no virtual sound card installation.

---

### **1. About This Program (Background)**

In daily computer use, recording internal system audio is an everyday need, yet in practice the experience is often disappointing. We frequently want to save a piece of audio, only to have it ruined by sudden notification chimes, unrelated voice messages, or background music, making it difficult to obtain a clean, pure recording.

For example, suppose you are attending an important online lecture and want to record the entire session for later review. The content is rich and the instructor's voice is clear. At the same time, however, you are pulled into an urgent team voice call with noisy discussions going on. If you use the system's built-in or conventional recording software, it will indiscriminately mix the lecturer's voice, your teammates' discussion, and occasional notification dings from various apps into one track. What you end up with is a chaotic, virtually unusable recording. So can we "record" only a specific application's audio, just like selecting a single window for a screenshot?

Or consider users of screen readers who want to record a podcast. They rely on screen-reader speech to browse documents and perform actions, yet those spoken prompts must never appear in the final published episode. Or conversely, you may want only a specific program's sound recorded and nothing else—for instance, recording a tutorial where the screen reader's audio should be captured alongside it. Even trickier, many modern laptops have removed the "Stereo Mix" feature altogether to simplify audio drivers, making even basic internal system recording out of reach and causing major inconvenience for creators.

Developers face similar pain points. Suppose you need to build a desktop karaoke app that simultaneously records the user's dry vocals (from a microphone) and backing music from a media player. Under traditional audio architectures, this is nearly impossible: standard methods only capture the system mix—the combined output of all audio—and cannot isolate the pure audio stream of a backing player (such as QQ Music or NetEase Cloud Music). Developers often have to rely on complex workarounds like virtual audio routing or process-injection hooking, which both raise the barrier for users and introduce instability.

It is much like a screenshot tool that can only capture the entire screen and cannot select a single window region. Traditional internal recording is like a "full-screen screenshot" that lumps every playing sound together so the user cannot separate out a specific process's audio. By contrast, our process-level audio capture works like a precise "window screenshot," targeting a specific application and capturing only its audio stream to achieve true audio-level isolation.

All of the scenarios above point to one core problem: **precise, isolated capture of process-level audio streams**.

In the past, the most common workaround was using virtual audio devices (such as VB-CABLE, Voicemeeter, etc.). Virtual audio driver software creates virtual input and output channels on the computer, allowing users to manually "patch" audio streams between different apps, which does achieve a degree of separation. However, this usually requires users to understand relatively complex audio routing concepts and configure them manually, and the added software layer can introduce hard-to-debug latency or stability issues.

The turning point arrived around Windows 10 2004 (build 19041). Microsoft introduced native support for **process-level audio loopback capture** in its underlying WASAPI audio architecture for the first time. That means developers can finally ask the operating system directly to capture a specific process's audio stream, without taking detours through third-party tools.

This project is a lightweight command-line program built on that system capability. It aims to offer users a new approach, leveraging native Windows audio session interfaces to quickly and accurately capture the audio output of specific applications.

More importantly, this capability has a highly valuable application: providing high-quality input for AI speech recognition. Speech-to-text models such as OpenAI Whisper are very sensitive to the signal-to-noise ratio of input audio. With the approach demonstrated in this project—isolating audio streams via process exclusion or inclusion mode—users can easily filter out background music, unrelated speech, and system notifications from other apps, delivering a much cleaner audio stream to the recognition engine and significantly improving the accuracy and reliability of real-time captions, meeting minutes, and similar applications. All of this requires no extra hardware or complex software setup, runs natively at the OS level, and delivers excellent performance.

---

### **2. Features & Usage**

#### **2.1 Feature Overview**

This program is a simple command-line internal recording tool centered on different levels of audio loopback capture:

*   **Global Loopback Recording**: Captures all audio from the system's current default audio output device, equivalent to the traditional "Stereo Mix" feature without depending on hardware support.
*   **Process Inclusion Recording**: Targets a Process ID (PID) and records only the audio emitted by that specific process and all of its child processes.
*   **Process Exclusion Recording**: Also targets a Process ID (PID) and records all system audio except that emitted by the specified process and its child processes.
*   **Standard Format Output**: All captured audio is saved as raw PCM `.wav` files (44.1 kHz sample rate, 16-bit depth, 2-channel stereo).
*   **Native & Lightweight**: Calls native Windows system APIs directly without installing any third-party drivers or dependency libraries; a standalone portable executable with minimal overhead.
*   **Asynchronous & Low Overhead**: Built on an asynchronous event-driven model with very low CPU usage during recording, avoiding any impact on system performance.

#### **2.2 How to Use**

##### **2.2.1 Preparation: Finding the Process ID (PID)**

Before using "Process Inclusion" (mode 1) or "Process Exclusion" (mode 2), you need to know the target program's Process ID (PID). This is a dynamic number that can change every time a program starts. You can find it in Windows Task Manager:

1.  Press `Ctrl + Shift + Esc` to open Task Manager.
2.  If Task Manager is in the simplified view, click "More details" at the bottom left to expand it.
3.  Switch to the "Details" tab.
4.  In the "Name" column, find the process name of the application you want to record or exclude, such as `chrome.exe` (Google Chrome), `msedge.exe` (Microsoft Edge), `wmplayer.exe` (Windows Media Player), etc.
5.  Next to it, the number shown in the "PID" column is the Process ID you need.

##### **2.2.2 Command-Line Arguments**

The program is controlled via the following three command-line arguments:

*   `--pid <PID>`: Specifies the ID of the target process. Required in modes `1` and `2`.
*   `--mode <MODE>`: Sets the recording mode. Required.
    *   `0`: Global loopback mode
    *   `1`: Process inclusion mode
    *   `2`: Process exclusion mode
*   `--path <FILEPATH>`: Specifies the full path and filename of the output `.wav` file. Required.

##### **2.2.3 Usage Examples**

**Mode 0: Global Recording (Record all system audio)**

*   **Scenario**: You want to record all audio currently playing on your PC and save it to `D:\` as `system_audio.wav`.
*   **Command**:
    ```shell
    ProcessAudioRecorder.exe --mode 0 --path D:\system_audio.wav
    ```

**Mode 1: Process Inclusion Mode (Record only the specified program's audio)**

*   **Scenario**: You are watching an online video in Chrome and want to record only the browser's audio. From Task Manager, you find that `chrome.exe` has PID `8888`. You want to save the recording to `D:\` as `chrome_audio.wav`.
*   **Command**:
    ```shell
    ProcessAudioRecorder.exe --pid 8888 --mode 1 --path D:\chrome_audio.wav
    ```

**Mode 2: Process Exclusion Mode (Record all audio except the specified program)**

*   **Scenario**: You are in an important online meeting while a music player in the background (say PID `9999`) is playing music. You want to record only the meeting and other processes, completely excluding the music.
*   **Command**:
    ```shell
    ProcessAudioRecorder.exe --pid 9999 --mode 2 --path D:\meeting_audio.wav
    ```

##### **2.2.4 Stopping Recording**

Once the command runs successfully, recording begins and you will see real-time status output in the console window similar to:

```
● Recording [00:00:15] - Press Ctrl+C to stop
```

This dynamically displays the elapsed recording duration.

When you want to stop recording, ensure input focus is in the console window and press `Ctrl + C`. The program will respond immediately, gracefully stop audio capture, flush all buffered data to disk, fix the WAV file header, and exit automatically. The complete file will be saved at the path you specified.

---

### **3. Implementation Design**

The core code of this program resides in the `CLoopbackCapture` class. During development, the design centered on several key problems. Below are the design considerations and specific technical implementation details.

#### **3.1 Overall Architecture: Why Capture and Writing Must Be Decoupled**

An initial idea was to do everything in one simple loop: check if audio data is available, grab it, and write it directly to a file. That immediately proved unworkable.

The problem is that audio capture is an extremely time-sensitive task. The Windows audio engine prepares a new batch of audio data at fixed intervals (for example, every 10 milliseconds). The program must respond within this tiny time window and pull the data out of the buffer. Any minor delay—say a few tens of milliseconds—can mean the buffer has not been drained when the next packet arrives, causing data overwrites, commonly heard as clicks, pops, or dropped frames.

File writing, by contrast, is fundamentally an I/O operation. Its completion time depends on many uncontrollable factors: whether the drive is HDD or SSD, current system I/O load, whether antivirus software is scanning, and so on. It can take anywhere from a few milliseconds to hundreds of milliseconds and is highly unpredictable.

Putting both tasks on the same thread would be like asking a 100-meter sprinter to carry a sandbag of unpredictable weight. The outcome is easy to imagine.

Therefore, the first key architectural decision was that **these two tasks must be completely separated**. The program adopts a classic producer-consumer task-queue pattern:

1.  **A "Producer" Thread**: This role is played by the Windows Media Foundation (WMF) callback thread. Its responsibility is kept strictly single-purpose: as soon as it is woken by the system, it grabs data from the audio engine's shared memory as fast as possible via `m_AudioCaptureClient->GetBuffer()`, then immediately **moves** the data block (a `std::vector<BYTE>`) into a shared in-memory queue `m_AudioQueue`. Once that move is done, its job is finished and it yields immediately to wait for the next wakeup. Everything happens in memory at high speed.

2.  **A "Consumer" Thread**: This is a standard C++ thread (`std::thread`) manually spawned in `OnStartCapture`, executing `WriterThreadProc`. This thread can run at a relaxed pace. Its sole job is to check whether `m_AudioQueue` has pending data. If so, it pops the block and calmly calls `WriteFile` to write it to disk. Even if a write takes a long time, it never blocks the fast-running producer.

The two exchange data via `m_AudioQueue` and synchronize via `m_QueueMutex`, achieving clean temporal and spatial decoupling and fundamentally guaranteeing smooth audio capture and data integrity.

#### **3.2 Core API: Exploring the "Secret Channel" for Process Audio Streams**

The magic of process isolation does not come from complex real-time audio packet analysis, but from finding the right system API. For global recording, we use `WASAPI`'s traditional `IMMDevice::Activate` to obtain the `IAudioClient` interface of the default audio device. To achieve process isolation, however, we must use `ActivateAudioInterfaceAsync`.

The key to this function lies in its third parameter, a `PROPVARIANT` structure, where the caller passes an `AUDIOCLIENT_ACTIVATION_PARAMS` struct. Two fields are critical:
*   `ActivationType` must be set to `AUDIOCLIENT_ACTIVATION_TYPE_PROCESS_LOOPBACK`.
*   `ProcessLoopbackParams.TargetProcessId` is set to the PID of the target process we want to capture.

When we call `ActivateAudioInterfaceAsync` with these parameters, we are effectively sending a special request to the Windows audio subsystem (`AudioSrv.dll`). Upon receiving it, rather than returning an endpoint representing a physical device (like speakers), the OS **dynamically constructs in kernel space a virtual capture endpoint associated solely with the target process's audio stream**.

All data we subsequently pull from this endpoint via `IAudioCaptureClient` is naturally a clean audio stream already filtered by the OS. The efficiency and stability of this OS-level native support far surpass any user-space workaround. Honestly, the first time I succeeded in calling it and capturing pure process audio, it really felt like discovering a "secret channel."

#### **3.3 Async Model: Evolving from "Busy Waiting" to "Event-Driven"**

Once how to fetch data was settled, the next question was: how do we know *when* to fetch data?

The most naive idea is a loop that repeatedly calls `IAudioCaptureClient::GetNextPacketSize()` to check for new data, with a short `Sleep` in between to keep CPU usage from spiking. While simple, this busy-waiting/polling approach has clear drawbacks: choosing the `Sleep` duration is a dilemma—too long increases latency, too short wastes CPU resources.

Fortunately, WASAPI provides a far more elegant event-driven model. In `ActivateCompleted` and `ActivateAudioInterfaceGlobal`, we set it up as follows:
1.  First, via `m_AudioClient->SetEventHandle(m_SampleReadyEvent.get())`, we give the audio client a kernel event handle (`m_SampleReadyEvent`) we created. Whenever the audio engine has a new batch of data ready, it automatically signals (sets) this event.
2.  Next, we use Media Foundation's `MFPutWaitingWorkItem` function. It acts like a smart scheduler: we tell it, "Watch `m_SampleReadyEvent` for me. Once it is signaled, dispatch a thread from your thread pool to run my `OnSampleReady` callback."
3.  Most crucially, after `OnSampleReady` finishes processing the data, as long as the program is still capturing, we **call `MFPutWaitingWorkItem` again** at the end of the function, effectively renewing our subscription for the next event.

This forms a clean closed loop. Most of the time when there is no audio data, no capture thread is active and related CPU usage is near zero. Only when a hardware interrupt notifies the CPU of new data and the audio engine finishes processing and triggers the event is our code woken up to run. It is a very efficient asynchronous pattern.

#### **3.4 Engineering Practice: A C++ Macro to Simplify COM Callbacks**

Working with low-level Windows APIs—especially core APIs like Media Foundation—inevitably means working with COM. That means implementing a lot of callback interfaces such as `IActivateAudioInterfaceCompletionHandler` and `IMFAsyncCallback`. Textbook code has you write a separate `class` for every interface and implement all three `IUnknown` methods (`QueryInterface`, `AddRef`, `Release`) in full. The project needs at least three such callback objects; writing them all out produces a lot of boilerplate that differs only in name.

I personally dislike writing that kind of repetitive code, and I suspect you do too. To keep the main `CLoopbackCapture` class clean, I borrowed a common C++ engineering technique and defined the `METHODASYNCCALLBACK` macro in `common.h`.

It is not a simple text substitution. When we use `METHODASYNCCALLBACK(CLoopbackCapture, SampleReady, OnSampleReady)` inside `CLoopbackCapture`, the preprocessor expands it to **define a nested class named `CallbackSampleReady` inside `CLoopbackCapture`**. This nested class inherits from `IMFAsyncCallback` and implements all of its methods.

The key trick here is the `offsetof` macro. Inside the nested class's constructor and methods, `this` gives us the address of the nested class object. Because it is declared as a member variable inside `CLoopbackCapture`, its address has a fixed compile-time offset from the enclosing `CLoopbackCapture` object. Using `(Parent*)((BYTE*)this - offsetof(Parent, m_x##AsyncCallback))`, we can safely compute the parent object pointer in reverse and cleanly delegate the callback's `Invoke` call to the parent's `OnSampleReady` member function.

With this approach, a single macro line in the main class replaces dozens of lines of repetitive COM boilerplate while preserving type safety and high performance.

#### **3.5 Concurrency Details: Proper Use of `std::condition_variable`**

In the consumer thread `WriterThreadProc`, when `m_AudioQueue` is found to be empty, it needs to wait. Waiting with a spin loop like `while(m_AudioQueue.empty()) {}` would peg a CPU core at 100%.

Here we use C++11's `std::condition_variable` for efficient waiting. Calling `m_QueueCV.wait(lock, ...)` puts the consumer thread to sleep and atomically releases the mutex `lock`, allowing the producer thread to enter the critical section.

Notice the second argument to `wait`, the lambda `[this] { return !m_AudioQueue.empty() || !m_bIsCapturing; }`. This is more than just a wakeup condition. Anyone familiar with multithreaded programming knows about "spurious wakeups," where a thread can wake unexpectedly without being `notify`-ed. Without this predicate lambda, a spuriously woken thread would proceed while the queue is still empty, causing errors. With the lambda, every time the thread wakes—whether normally or spuriously—it re-evaluates the condition and only returns from `wait` when the condition is true (queue is non-empty or capture has stopped). This is a critical detail for correct concurrent code.

#### **3.6 Robustness: Resource Management with WIL**

Finally, let's talk about code robustness. One of the biggest headaches when writing Windows programs in C++ is resource management. COM interface pointers need `Release`, kernel handles (`HANDLE`) need `CloseHandle`. In complex functions with multiple `return` paths or potential exceptions, it is all too easy to miss releasing a resource on some branch—the root cause of many long-running stability bugs.

To eliminate this entirely, the project adopts Microsoft's official Windows Implementation Library (WIL) throughout. It is a header-only library providing RAII (Resource Acquisition Is Initialization) smart wrapper classes.

In the code, you will see declarations such as:
*   `wil::com_ptr_nothrow<IAudioClient> m_AudioClient;` instead of raw `IAudioClient*` pointers. When `m_AudioClient` is destroyed, its destructor automatically calls `Release()`.
*   `wil::unique_hfile m_hFile;` instead of raw `HANDLE`. When `m_hFile` leaves scope, its destructor automatically calls `CloseHandle()`.
*   `wil::unique_event_nothrow m_SampleReadyEvent;` similarly for managing event handles.

By using WIL everywhere, we no longer need to write any manual resource-cleanup statements. C++ scoping and destructors guarantee that no matter how a function exits, all managed resources are released properly and promptly. This keeps the logic remarkably clean, eliminates resource leaks at the root, and makes writing low-level system code far more pleasant.

---

### **4. Building from Source**

This project is built with Visual Studio 2022 and relies on the standard C++ toolchain and Windows SDK.

#### **4.1 Requirements**

*   **IDE**: Visual Studio 2022
*   **Workload**: Install the "Desktop development with C++" workload.
*   **Windows SDK**: Version 10.0.19041.0 or higher.

#### **4.2 Build Steps**

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/CingZeoi/AudioLoopbackRecorder.git
    ```

2.  **Open the Solution**
    Open `ProcessAudioRecorder.sln` in the repository root using Visual Studio 2022.

3.  **Restore NuGet Packages**
    The project depends on `Microsoft.Windows.ImplementationLibrary` (WIL), managed via NuGet. In Solution Explorer, right-click the `ProcessAudioRecorder` solution and select "Restore NuGet Packages". Visual Studio will automatically download and configure the dependencies.

4.  **Build the Project**
    *   In the top toolbar of Visual Studio, set the solution configuration to "Release".
    *   Set the solution platform to "x64".
    *   From the main menu, select "Build" -> "Build Solution", or press `F7`.

---

### **5. Limitations and Future Improvements**

The original goal of this project was to validate the feasibility of the new Windows audio API for specific scenarios, so the current implementation is more of a functional "prototype demo" meant to offer a new approach rather than a full-featured mature product. Due to limited personal time and energy, many promising directions have only been touched upon.

Process-level audio capture is relatively niche, yet it solves real pain points for specific users and workflows. This program stabilizes the core capture pipeline, but there is still plenty of room to polish it. If you are interested in this direction, here are several worthwhile improvements not yet implemented:

*   **More Output Formats**
    Currently the program only outputs uncompressed WAV files. While that is the most direct choice for preserving audio quality, it produces large files. An obvious improvement is integrating audio encoders—for example, `lame` for MP3 output or `libopus` for the more modern, higher-compression Opus format—which would greatly increase practical utility.

*   **Better User Interaction**
    A CLI is efficient for developers, but for everyday users having to open Task Manager to look up a PID and type commands every time is inconvenient. A simple GUI listing all currently active audio-playing processes, where one click starts or stops recording, would dramatically lower the barrier to entry.

*   **Modularizing Core Logic**
    Currently all capture logic is encapsulated in the `CLoopbackCapture` C++ class, designed for high cohesion and independence. In theory, we can refactor it slightly, compile it into a DLL, and export a stable C-style API. That would turn `ProcessAudioRecorder` from a standalone tool into a reusable "audio capture engine" that Python, C#, Rust, or any FFI-capable language could easily integrate.

This program is just a first step. I have open-sourced it hoping to offer a practical idea and reference implementation for others facing similar problems. If you have new ideas or deeper insights in any direction, Issues and Pull Requests are very welcome!

---

### **6. Acknowledgements & License**

#### **Acknowledgements**

First, thanks to the engineers at Microsoft for providing such a powerful and well-designed process-level audio capture API on Windows—it is the foundation of everything here.

Thanks also to the developers of the Windows Implementation Library (WIL), whose excellent library makes modern, safe Windows system programming in C++ far more efficient and enjoyable.

During development, I also benefited greatly from many technical articles, docs, and community discussions on WASAPI and Media Foundation shared by developers online—my sincere thanks to all of them.

#### **License**

**Copyright (c) 2025 CingZeoi(Cirong.Zhang). All rights reserved.**

This project is licensed under the **MIT License**.

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

**The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.**

This software is intended as a technical tool for legitimate, authorized audio processing and recording needs.

**Do not use this software for any purpose that violates local, national, or international laws.** This includes, without limitation, recording, intercepting, or collecting private audio conversations or data without the explicit consent of all relevant parties. Audio recording is governed by strict privacy regulations in many jurisdictions.

Users of this software bear full responsibility for ensuring their use complies with all applicable privacy and data security laws. The author assumes no liability for any misuse of this software or any legal consequences arising from such misuse. Please use this tool responsibly while respecting others' privacy and lawful rights.

The software is provided "as is", without warranty of any kind, express or implied, including but not limited to the warranties of merchantability, fitness for a particular purpose and noninfringement. In no event shall the authors or copyright holders be liable for any claim, damages or other liability, whether in an action of contract, tort or otherwise, arising from, out of or in connection with the software or the use or other dealings in the software.

---

### **7. References**

During development, the following official Microsoft documentation provided key guidance and reference:

1.  **[Capturing an Audio Stream](https://github.com/MicrosoftDocs/win32/blob/docs/desktop-src/CoreAudio/capturing-a-stream.md)**
    *   Details the fundamental workflow and core concepts for capturing audio streams with WASAPI.

2.  **[Loopback Recording](https://github.com/MicrosoftDocs/win32/blob/docs/desktop-src/CoreAudio/loopback-recording.md)**
    *   Explains how to perform audio loopback recording, serving as the theoretical basis for "Stereo Mix".

---

### **About the Author:**

**Cirong Zhang (张赐荣)**, visually impaired developer and digital accessibility advocate.

For many years, deeply engaged in research and practice on Web/PC/Mobile accessibility, with unique theoretical insights and extensive hands-on experience in cross-platform accessibility solutions.

Specializes in software UX design for visually impaired users, dedicated to improving product accessibility through professional expertise.
