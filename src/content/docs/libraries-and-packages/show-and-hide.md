---
title: "show and hide Keywords"
description: "Selective Import: Control namespace API Surface: Minimize exposure Performance: Reduce loaded symbols Readability: Clear dependencies Definition..."
sidebar:
  order: 3
---
### About

- **Selective Import**: Control namespace
- **API Surface**: Minimize exposure
- **Performance**: Reduce loaded symbols
- **Readability**: Clear dependencies

### Main Topics

1. **show Keyword**

   - **Definition**: Import only specified members
   - **Example**:
     ```dart title="example.dart"
     import 'package:collection/collection.dart' show DeepCollectionEquality;
     ```

2. **hide Keyword**

   - **Definition**: Exclude specified members
   - **Example**:
     ```dart
     import 'dart:math' hide log;
     ```

3. **Namespace Pollution**

   - **Definition**: Avoiding conflicts
   - **Example**:
     ```dart title="example.dart"
     import 'package:model_a.dart' show User;
     import 'package:model_b.dart' show Product;
     ```

4. **Performance Impact**

   - **Definition**: Tree shaking
   - **Example**:
     ```dart title="example.dart"
     import 'package:large_library.dart' show onlyNeededFunction;
     ```

5. **Common Patterns**
   - **Definition**: Typical usage
   - **Example**:
     ```dart title="example.dart"
     import 'package:flutter/material.dart' show MaterialApp, Scaffold;
     import 'package:http/http.dart' hide IOClient;
     ```

### How to Use

- **Minimalism**: Import only what's needed
- **Conflicts**: Hide problematic members
- **Documentation**: Note why members are hidden
- **Testing**: Expose different sets

### How It Works

1. **Filtering**: Limits visible identifiers
2. **Compilation**: Affects tree shaking
3. **Scope**: Applies per import
4. **Analysis**: Tools understand restrictions

**Example**:

```dart title="example.dart"
// Only import specific widgets
import 'package:flutter/material.dart' show AppBar, Text, Scaffold;

// Hide platform-specific implementations
import 'package:http/http.dart' hide BrowserClient;
```

## Conclusion

> The show and hide keywords provide precise control over which library members are brought into scope, helping to prevent naming conflicts, reduce namespace pollution, and improve code clarity by making dependencies explicit.
