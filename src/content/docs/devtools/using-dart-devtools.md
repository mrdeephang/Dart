---
title: "Using Dart DevTools"
description: "Explore Dart DevTools to inspect memory, profile CPU hotspots, monitor network traffic, and debug Dart and Flutter apps."
sidebar:
  order: 1
---
**Dart DevTools** is the official suite of performance and debugging utilities built into the Dart and Flutter SDKs. It runs as a web-based workspace connected directly to your running Dart VM.

## Launching Dart DevTools

Start a Dart program with VM service observation enabled, then launch DevTools:

```bash
# Run a Dart script with VM debugging enabled
dart --observe bin/main.dart

# Or launch DevTools directly from the CLI
dart devtools
```

In VS Code or Android Studio, you can also open DevTools directly from the Command Palette (**Dart: Open DevTools**) while a debug session is active.

## Key DevTools Tabs

| Tab | What It Helps You Diagnose |
| :--- | :--- |
| **Debugger** | Step through code, set conditional breakpoints, inspect call stacks and local variables. |
| **Logging** | View structured `dart:developer` logs, stdout output, GC events, and framework events in real time. |
| **CPU Profiler** | Record flame charts and call trees to locate expensive functions. |
| **Memory** | Monitor heap usage, force garbage collection, and compare allocation snapshots to catch leaks. |
| **Network** | Inspect HTTP/Socket requests, headers, payloads, and latency timings. |
| **Flutter Inspector** | *(Flutter apps)* Inspect the live widget tree, layout constraints, and rebuild counts. |

## Emitting Structured DevTools Logs

Using `log()` from `dart:developer` attaches timestamps, log levels, and custom names that appear cleanly inside the DevTools **Logging** view:

```dart live title="main.dart"
import 'dart:developer' as developer;

void processOrder(String orderId) {
  developer.log(
    'Processing order $orderId',
    name: 'app.checkout',
    level: 800,
  );
  print('Order $orderId queued.');
}

void main() {
  processOrder('ORD-2048');
}
```

> **Tip:** Keep the DevTools **Logging** and **Memory** views open during long-running tests, because unexpected object growth or high-frequency log noise is easy to spot early.
