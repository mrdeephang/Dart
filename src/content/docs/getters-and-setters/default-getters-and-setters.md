---
title: "Default Getters and Setters"
description: "Implicit Accessors: Created automatically for all fields Field-like Syntax: Accessed like regular fields No Overhead: No performance penalty Uniform..."
sidebar:
  order: 1
---
### About

- **Implicit Accessors**: Created automatically for all fields
- **Field-like Syntax**: Accessed like regular fields
- **No Overhead**: No performance penalty
- **Uniform Access Principle**: Same syntax for fields and getters

### Main Topics

1. **Basic Usage**

   - **Definition**: Automatic generation
   - **Example**:

     ```dart live title="main.dart"
     class Person {
       String name; // Default getter/setter
     }

     void main() {
       var p = Person();
       p.name = 'Alice'; // Uses setter
       print(p.name);    // Uses getter
     }
     ```

2. **Final Fields**

   - **Definition**: Read-only access
   - **Example**:
     ```dart
     class Circle {
       final double radius; // Only getter
     }
     ```

3. **Type Safety**

   - **Definition**: Enforced by compiler
   - **Example**:

     ```dart live title="main.dart"
     class Box {
       int size;
     }

     void main() {
       var b = Box();
       b.size = 'text'; // Compile error
     }
     ```

4. **Null Safety**

   - **Definition**: Non-nullable by default
   - **Example**:
     ```dart
     class User {
       String name; // Non-nullable
     }
     ```

5. **Inheritance**

   - **Definition**: Works with subclasses
   - **Example**:

     ```dart
     class Animal {
       int age;
     }

     class Dog extends Animal {
       // Inherits age getter/setter
     }
     ```

### How to Use

- **Simple Fields**: Use default accessors
- **Read-only**: Mark fields final
- **Type Safety**: Use type annotations
- **Initialization**: Required for non-nullables

### How It Works

1. **Compilation**: Generates accessors
2. **Access**: Same as field access
3. **Optimization**: Inlined by compiler
4. **Null Safety**: Enforced statically

**Example**:

```dart live title="main.dart"
class Rectangle {
  double width, height;

  Rectangle(this.width, this.height);
}

void main() {
  var rect = Rectangle(10, 20);
  print(rect.width); // Default getter
  rect.height = 30;  // Default setter
}
```

## Conclusion

> Default getters and setters provide a clean, efficient way to access object state with field-like syntax while maintaining encapsulation. They're ideal for simple properties that don't require additional logic during access or modification.
