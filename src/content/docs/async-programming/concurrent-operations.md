---
title: "Concurrent Asynchronous Operations"
description: "Handling concurrent asynchronous operations is crucial for developing responsive applications. Dart provides several mechanisms to manage these..."
sidebar:
  order: 4
---
## About

Handling concurrent asynchronous operations is crucial for developing responsive applications. Dart provides several mechanisms to manage these operations effectively, ensuring that tasks run in parallel without blocking the main thread. This is achieved through the use of `Future`s, `Stream`s, and asynchronous programming patterns.

## Information

### Futures

- **Definition:** A `Future` represents a computation that will complete at some point in the future, potentially returning a value or an error.
- **Creating Futures:** Use `Future` constructors or asynchronous functions (`async`/`await`) to create and manage asynchronous operations.
- **Handling Results:** Use methods like `then`, `catchError`, and `whenComplete` to handle successful results, errors, and finalization.
- **Chaining Futures:** You can chain multiple `Future`s to perform sequential asynchronous operations.

### Streams

- **Definition:** A `Stream` represents a sequence of asynchronous events. It allows you to handle multiple values over time.
- **Creating Streams:** Use `Stream` constructors or asynchronous generators to create streams.
- **Listening to Streams:** Register listeners with `onData`, `onError`, and `onDone` to handle incoming data, errors, and completion events.
- **Transforming Streams:** Use methods like `map`, `where`, and `asyncExpand` to process and transform stream data.

## Use

### Futures

- **Handling Concurrent Operations:** Use `Future.wait` to wait for multiple futures to complete and handle their results collectively.
- **Example:**

  ```dart live title="main.dart"
  Future<String> fetchData(String url) async {
    // Simulate network request
    await Future.delayed(Duration(seconds: 1));
    return 'Data from $url';
  }

  void main() async {
    var urls = ['url1', 'url2', 'url3'];

    var futures = urls.map((url) => fetchData(url));
    var results = await Future.wait(futures);

    results.forEach(print);
  }
  ```

### Explanation:

Future.wait allows handling multiple asynchronous operations in parallel and waits for all to complete.

- Streams
  Handling Continuous Data: Use streams for continuous or periodic data updates, such as live data feeds or user input events.

### Example:

```dart live title="main.dart"
Stream<int> countUpTo(int max) async* {
  for (int i = 1; i <= max; i++) {
    await Future.delayed(Duration(seconds: 1));
    yield i;
  }
}

void main() async {
  var stream = countUpTo(5);

  await for (var value in stream) {
    print(value);
  }
}
```

## Overall

Handling concurrent asynchronous operations in Dart involves using **Futures** and **Streams**:

- **Futures:** Represent single asynchronous computations. Use them for tasks that complete once, like network requests. Combine multiple futures with `Future.wait` to handle concurrent operations.

  **Example:**

  ```dart
  var results = await Future.wait([fetchData(url1), fetchData(url2)]);
  ```

Futures are ideal for handling discrete asynchronous tasks, while streams excel at managing ongoing data, together enabling efficient and responsive application design.
