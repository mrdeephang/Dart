---
title: "Error Handling in Asynchronous Dart"
description: "Error handling in asynchronous Dart is crucial for building robust applications that can gracefully handle unexpected situations, such as network..."
sidebar:
  order: 3
---
## About

Error handling in asynchronous Dart is crucial for building robust applications that can gracefully handle unexpected situations, such as network failures or invalid data. Dart provides several mechanisms to manage errors effectively in asynchronous code, whether you are dealing with `Future`s or `Stream`s. Proper error handling ensures that your application can respond to failures without crashing and provide meaningful feedback to users.

## How It Works

- **Try-Catch with Async-Await:** When using `async` and `await`, you can handle errors using a `try-catch` block. This allows you to catch exceptions thrown by any `Future` within an `async` function and handle them appropriately.

- **Using `.catchError`:** For error handling with `Future`s, Dart offers the `.catchError` method, which can be used after a `.then` call. This is particularly useful when chaining multiple asynchronous operations.

- **Handling Errors in Streams:** Error handling in streams is done by providing an `onError` callback when listening to the stream. This callback will be triggered whenever an error occurs in the stream. You can also handle errors globally by using the `.handleError` method on the stream.

- **Re-throwing Errors:** Sometimes, after catching an error, you may want to re-throw it to let it propagate further up the call stack. This is particularly useful when you want to log an error but still allow higher-level error handlers to deal with it.

## Example

### Using Try-Catch with Async-Await

```dart live title="main.dart"
Future<void> fetchData() async {
  try {
    var data = await fetchRemoteData(); // Simulated network request
    print('Data received: $data');
  } catch (e) {
    print('Error occurred: $e');
  }
}

Future<String> fetchRemoteData() {
  // Simulates a failed network request
  return Future.delayed(Duration(seconds: 2), () => throw 'Network error');
}

void main() async {
  await fetchData();
}
```

## Overall

Effective error handling is a critical aspect of writing resilient asynchronous code in Dart. By using `try-catch`, `.catchError`, and error handling in streams, you can manage unexpected situations gracefully and maintain the stability of your application. Whether dealing with `Future`s or `Stream`s, proper error handling ensures that your application can recover from failures, provide useful error messages, and continue functioning without interruptions.
