---
title: "Const Objects & Compile-Time Constants"
description: "Compile-Time Constants are values determined during compilation. Created using const keyword for immutable values. More efficient than regular objects..."
sidebar:
  order: 2
---
## Const Objects and Compile-Time Constants

### About

- **Compile-Time Constants** are values determined during compilation.
- Created using `const` keyword for immutable values.
- More efficient than regular objects (single instance in memory).
- Used extensively in Flutter widget trees.

### Main Topics

1. **Basic Const Usage**

   - **Definition**: Creating simple constants.
   - **Example**:
     ```dart
     const defaultPadding = 8.0;
     const appName = 'MyApp';
     ```

2. **Const Constructors**

   - **Definition**: Creating immutable classes.
   - **Example**:
     ```dart
     class Point {
       final double x, y;
       const Point(this.x, this.y);
     }
     ```

3. **Const Collections**

   - **Definition**: Immutable lists/maps/sets.
   - **Example**:
     ```dart
     const colors = ['red', 'green', 'blue'];
     const config = {'debug': false, 'retries': 3};
     ```

4. **Performance Benefits**

   - **Definition**: Memory and speed advantages.
   - **Example**:
     ```dart
     // One instance shared everywhere:
     const emptyList = const [];
     ```

5. **When to Use Const**

   - **Definition**: Ideal use cases.
   - **Example**:
     ```dart
     // Good for:
     // - Widget constructors
     // - Configuration values
     // - Default parameters
     ```

### How to Use

- **Widgets**: Always use const for stateless widgets
- **Collections**: Use for immutable data
- **Constructors**: Mark classes with const when possible
- **Parameters**: Use for default values

### How It Works

1. **Compilation**: Values evaluated at compile time
2. **Canonicalization**: Single instance reused
3. **Tree Shaking**: Unused constants removed
4. **Embedding**: Stored in special constant pool

**Example Widget Optimization:**

```dart
@override
Widget build() {
  return const MyWidget(  // Saves rebuilds
    child: const Text('Hello'),
  );
}
```

## Conclusion

> Const objects and compile-time constants are powerful Dart features that improve application performance through memory sharing and immutable data. Their proper use significantly reduces widget rebuilds in Flutter and optimizes memory usage across the entire application.
