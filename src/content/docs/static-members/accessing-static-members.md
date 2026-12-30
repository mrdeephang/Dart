---
title: "Accessing Static Members"
description: "Class Reference: Accessed via class name Inheritance: Not polymorphic Visibility: Public/private rules apply Import Aliases: Affects access syntax"
sidebar:
  order: 4
---
### About

- **Class Reference**: Accessed via class name
- **Inheritance**: Not polymorphic
- **Visibility**: Public/private rules apply
- **Import Aliases**: Affects access syntax

### Main Topics

1. **Basic Access**

   - **Definition**: Class name prefix
   - **Example**:
     ```dart
     print(MathConstants.pi);
     StringUtils.capitalize('text');
     ```

2. **Within Class**

   - **Definition**: Omitting class name
   - **Example**:

     ```dart
     class Counter {
       static int _count = 0;

       Counter() {
         _count++; // No class name needed
       }
     }
     ```

3. **Inheritance**

   - **Definition**: Static shadowing
   - **Example**:

     ```dart
     class Parent {
       static String name = 'Parent';
     }

     class Child extends Parent {
       static String name = 'Child'; // Shadows Parent.name
     }
     ```

4. **Import Aliases**

   - **Definition**: Affected by `as`
   - **Example**:

     ```dart title="example.dart"
     import 'package:utils.dart' as utils;

     void main() {
       utils.StringUtils.capitalize('text');
     }
     ```

5. **Visibility Rules**
   - **Definition**: Library-private statics
   - **Example**:
     ```dart
     class _Internal {
       static String _secret = 'data';
     }
     ```

### How to Use

- **Organization**: Group related statics
- **Naming**: Clear class names
- **Access**: Use full class name
- **Documentation**: Explain usage

### How It Works

1. **Resolution**: At compile time
2. **Binding**: Static to class
3. **Performance**: Direct access
4. **Scope**: Lexical rules apply

**Example**:

```dart live title="main.dart"
class ColorPalette {
  static const Color primary = Color(0xFF6200EE);
  static const Color secondary = Color(0xFF03DAC6);

  static List<Color> get allColors => [primary, secondary];
}

void main() {
  final buttonColor = ColorPalette.primary;
  final availableColors = ColorPalette.allColors;
}
```

## Conclusion

> Accessing static members in Dart follows clear rules using class name qualification. While they don't participate in inheritance polymorphism, statics provide efficient class-level functionality that can be organized, documented, and accessed in a consistent manner throughout your codebase.
