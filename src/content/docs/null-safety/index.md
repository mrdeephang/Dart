---
title: "Null Safety in Dart"
description: "Master Dart sound null safety: nullable types (?, !), null-aware operators (??, ?.), late initialization, type promotion, and collections."
---
Sound null safety guarantees that variables cannot hold `null` unless you explicitly allow it in their type. Errors that used to crash apps at runtime are caught by the analyzer before your code ever runs.

## 1. Non-Nullable vs. Nullable Types

By default, every type in Dart is **non-nullable**. Append `?` to allow `null`, and use `!` (the null assertion operator) only when you are 100% certain a nullable value is non-null.

```dart live title="main.dart"
void main() {
  String name = 'Dart'; // Non-nullable: cannot be null
  String? nickname;     // Nullable: defaults to null

  print(name.length);
  print(nickname); // Prints: null

  nickname = 'Darter';
  print(nickname!.toUpperCase()); // Safe here because nickname was assigned
}
```

## 2. Null-Aware Operators (`?.`, `??`, `??=`)

Dart provides concise operators for working with nullable expressions safely:

- `?.` — Conditional member access (returns `null` if the receiver is `null`)
- `??` — Fallback value if the left side is `null`
- `??=` — Assign only if the variable is currently `null`

```dart live title="main.dart"
void main() {
  String? username;

  // Conditional property access + fallback value
  int length = username?.length ?? 0;
  print('Length: $length');

  // Assign only if null
  username ??= 'Guest';
  print('Welcome, $username!');
}
```

## 3. Type Promotion

When Dart can prove via control-flow analysis that a nullable local variable is not `null`, it automatically **promotes** its type to non-nullable inside that branch.

```dart live title="main.dart"
void printLength(String? text) {
  if (text == null) {
    print('No text provided.');
    return;
  }
  // text is automatically promoted from String? to String here
  print('Characters: ${text.length}');
}

void main() {
  printLength(null);
  printLength('Sound Null Safety');
}
```

## 4. The `late` Keyword

Use `late` when a non-nullable variable cannot be initialized immediately at declaration, or when you want **lazy initialization** (evaluated only when first read).

```dart live title="main.dart"
class Config {
  late final String apiEndpoint;

  void load() {
    apiEndpoint = 'https://api.example.com/v1';
  }
}

void main() {
  final config = Config();
  config.load();
  print(config.apiEndpoint);
}
```

> **Warning:** Reading a `late` variable before initializing it throws a runtime `LateInitializationError`. Prefer nullable types (`String?`) when a value might legitimately remain absent.

## 5. Null Safety with Collections

Type arguments clearly distinguish whether a collection itself can be `null` versus whether its elements can be `null`:

- `List<int>` — non-null list of non-null ints
- `List<int?>` — non-null list that can contain `null` elements
- `List<int>?` — nullable list of non-null ints
- `Map<String, int>` — lookup `map['missing']` always returns `int?`!

```dart live title="main.dart"
void main() {
  List<int?> scores = [95, null, 88];
  Map<String, int> ages = {'Alice': 28};

  int bobAge = ages['Bob'] ?? 0; // Map lookup returns int?
  print('Scores: $scores, Bob age fallback: $bobAge');
}
```

## 6. Quick Exercise

Try running and fixing this snippet by safely defaulting `discount` to `0.0` when absent:

```dart live title="main.dart"
double finalPrice(double price, double? discount) {
  final appliedDiscount = discount ?? 0.0;
  return price - appliedDiscount;
}

void main() {
  print(finalPrice(100, null));
  print(finalPrice(100, 15));
}
```
