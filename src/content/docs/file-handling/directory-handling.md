---
title: "Directory Handling in Dart"
description: "Working with directories is an essential part of file system management. In Dart, the dart:io library provides a set of tools for creating, listing..."
sidebar:
  order: 6
---
## Introduction

Working with directories is an essential part of file system management. In Dart, the `dart:io` library provides a set of tools for creating, listing, deleting, and checking directories. Managing directories efficiently is crucial when dealing with file organization, temporary storage, or user data management.

## About

The `Directory` class in Dart provides methods to:

- **Create Directories**: Create new directories with support for recursive creation.
- **List Contents**: List files and directories within a specific directory.
- **Delete Directories**: Remove directories, including all their contents.
- **Check Existence**: Verify if a directory exists before performing operations.

By using these methods, Dart simplifies directory management, allowing developers to interact with the file system in a platform-independent manner.

## How to Use

### Key Methods for Directory Handling

- `create()`: Creates a new directory. You can also create a directory recursively using `create(recursive: true)`.
- `exists()`: Checks if a directory exists before performing operations.
- `list()`: Lists files and directories in the directory.
- `delete()`: Deletes a directory, optionally removing its contents.

### Method Signatures

```dart
Future<Directory> create({bool recursive = false});
Future<bool> exists();
Stream<FileSystemEntity> list({bool recursive = false, bool followLinks = true});
Future<void> delete({bool recursive = false});
```

## How It Works

1. Creating Directories
   You can create a directory using Directory.create(). If the directory or its parent directories don’t exist, you can use the recursive option to create the entire directory tree.

2. Listing Directory Contents
   To view the contents of a directory, use the Directory.list() method. This method returns a stream of FileSystemEntity objects, which can represent files, directories, or links.

3. Deleting Directories
   The delete() method allows you to remove a directory. The recursive option can be used to delete the directory and all its contents.

4. Checking Directory Existence
   Before creating or deleting a directory, you can check if it exists using the exists() method. This prevents errors caused by trying to delete a non-existent directory.

## Example

- Example 1: Creating a Directory

```dart title="main.dart (Dart VM / CLI)"
import 'dart:io';

void main() async {
  Directory dir = Directory('example_dir'); // Specify directory path

  try {
    // Check if directory exists
    if (await dir.exists()) {
      print('Directory already exists.');
    } else {
      // Create directory
      await dir.create();
      print('Directory created.');
    }
  } catch (e) {
    print('Error creating directory: $e');
  }
}
```

### Example 2: Listing Directory Contents

```dart title="main.dart (Dart VM / CLI)"
import 'dart:io';

void main() async {
  Directory dir = Directory('example_dir'); // Specify directory path

  try {
    if (await dir.exists()) {
      print('Listing contents of ${dir.path}:');
      await for (var entity in dir.list()) {
        print(entity.path);
      }
    } else {
      print('Directory does not exist.');
    }
  } catch (e) {
    print('Error listing directory contents: $e');
  }
}
```

## Example 3: Deleting a Directory

```dart title="main.dart (Dart VM / CLI)"
import 'dart:io';

void main() async {
  Directory dir = Directory('example_dir'); // Specify directory path

  try {
    if (await dir.exists()) {
      // Delete directory and its contents
      await dir.delete(recursive: true);
      print('Directory deleted.');
    } else {
      print('Directory does not exist.');
    }
  } catch (e) {
    print('Error deleting directory: $e');
  }
}
```

- Explanation:

1. Creating a Directory:

- Directory.create() is used to create the specified directory if it does not exist.
- You can check for the directory's existence using exists() to avoid creating duplicates.

2. Listing Directory Contents:

- The list() method returns a stream of FileSystemEntity objects (files or directories).
- Use the await for loop to asynchronously iterate through the contents.

3. Deleting a Directory:

- delete(recursive: true) ensures the directory and all its contents are removed.
  exists() is used before attempting to delete, preventing unnecessary errors.
  Summary
  Dart's Directory class offers efficient methods to handle directory-related tasks such as creation, deletion, and listing contents.
- The recursive option in both creation and deletion allows you to manage complex directory structures easily.
- By checking if a directory exists using exists(), you can avoid common file system errors and make your code more robust.
  > Using these methods, you can manage directories effectively in any Dart application, whether for organizing files, handling temporary data, or performing cleanup tasks.
