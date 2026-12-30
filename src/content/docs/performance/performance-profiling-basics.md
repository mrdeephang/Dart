---
title: "Performance Profiling Basics"
description: "Learn how to profile Dart and Flutter apps using DevTools CPU Profiler, Memory snapshots, and timeline events to find bottlenecks."
sidebar:
  order: 3
---
Performance optimization should always start with **measurement**, not guesswork. Dart's profiling workflow helps you inspect CPU hotspots, memory allocations, and frame rendering timelines before changing code.

## Core Profiling Areas

1. **CPU Profiling**: Measures where your application spends execution time across functions and call stacks.
2. **Memory Profiling**: Tracks heap growth, object allocations, and retained references that could cause garbage-collection pauses or leaks.
3. **Timeline / Frame Rendering**: Shows UI and raster thread frame durations (critical in Flutter to maintain 60fps / 120fps).

## Profiling Modes Matter

Never benchmark or profile performance in **Debug mode**. Debug builds include assertions, unoptimized JIT compilation, and service overhead.

- **Profile mode (`flutter run --profile`)**: Enables AOT-like performance while keeping DevTools tracing hooks active.
- **Release mode (`dart compile exe` / `flutter run --release`)**: Maximum optimization for final verification.

## Measuring Execution with Timeline Events

You can instrument custom spans inside your code using `dart:developer`'s `Timeline` API so they appear directly in DevTools Performance traces:

```dart live title="main.dart"
import 'dart:developer';

int sumSquares(int limit) {
  return Timeline.timeSync('sumSquares', () {
    var total = 0;
    for (var i = 0; i < limit; i++) {
      total += i * i;
    }
    return total;
  });
}

void main() {
  final result = sumSquares(10000);
  print('Result: $result');
}
```

## Step-by-Step Profiling Workflow

1. **Run in profile mode** (or attach Dart DevTools to a running Dart VM process with `dart --observe`).
2. **Open the Performance / CPU Profiler tab** and click **Record** while reproducing the slow interaction.
3. **Inspect the Flame Chart and Bottom-Up view** to identify functions with the highest **Self Time** or **Total Time**.
4. **Take Memory Heap Snapshots** before and after repeating an action to confirm unused objects are released by the garbage collector.
5. **Optimize and re-measure** to confirm your change actually reduced CPU time or allocations.

> **Key Takeaway:** Always profile realistic workloads in Profile mode, target the top bottlenecks shown in the Flame Chart, and verify gains with fresh measurements.
