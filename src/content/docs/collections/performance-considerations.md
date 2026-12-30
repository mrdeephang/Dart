---
title: "Collection Performance"
description: "Understanding the time complexity of operations on collections in Dart is crucial for optimizing performance. Different types of collections (Lists..."
sidebar:
  order: 11
---
## Performance Considerations in Dart Collections

### Time Complexity and Efficiency of Operations on Collections

#### How It Works

Understanding the time complexity of operations on collections in Dart is crucial for optimizing performance. Different types of collections (Lists, Sets, and Maps) have different time complexities for various operations. This helps in choosing the right collection type and understanding the performance implications of your operations.

- **Lists**: Time complexity for accessing, inserting, or deleting elements varies depending on the position of the element.
- **Sets**: Operations are typically faster due to their hash-based implementation, with average time complexities for insertion, deletion, and lookup being constant time.
- **Maps**: Similar to sets, maps generally provide fast access to values based on keys, with average time complexities for insertion, deletion, and access being constant time.

#### How to Use

Choose the appropriate collection type based on the time complexity requirements of your operations. For instance:

- Use `List` for ordered collections where indexing and sequential access are common.
- Use `Set` when you need to ensure uniqueness and perform fast membership tests.
- Use `Map` for quick key-based access to values.

#### Example: Time Complexity of Common Operations

##### Lists

- **Access**: O(1) - Accessing an element by index is constant time.
- **Insertion (at the end)**: O(1) - Adding an element to the end is constant time.
- **Insertion (at the beginning)**: O(n) - Inserting at the start requires shifting elements.
- **Deletion**: O(n) - Removing an element requires finding it and shifting elements.

```dart live title="main.dart"
void main() {
  List<int> numbers = [1, 2, 3, 4, 5];

  // Accessing an element by index (O(1))
  print(numbers[2]); // Output: 3

  // Adding an element to the end (O(1))
  numbers.add(6);
  print(numbers); // Output: [1, 2, 3, 4, 5, 6]

  // Inserting at the beginning (O(n))
  numbers.insert(0, 0);
  print(numbers); // Output: [0, 1, 2, 3, 4, 5, 6]

  // Removing an element (O(n))
  numbers.remove(3);
  print(numbers); // Output: [0, 1, 2, 4, 5, 6]
}
```

## Sets

- Insertion: O(1) - Adding an element is constant time on average.
- Deletion: O(1) - Removing an element is constant time on average.
- Lookup: O(1) - Checking for existence is constant time on average

```dart live title="main.dart"
void main() {
  Set<String> fruits = {'apple', 'banana', 'cherry'};

  // Checking if an element exists (O(1))
  print(fruits.contains('banana')); // Output: true

  // Adding an element (O(1))
  fruits.add('date');
  print(fruits); // Output: {apple, banana, cherry, date}

  // Removing an element (O(1))
  fruits.remove('apple');
  print(fruits); // Output: {banana, cherry, date}
}
```

## Maps

- Insertion: O(1) - Adding a key-value pair is constant time on average.
- Access: O(1) - Retrieving a value by key is constant time on average.
- Deletion: O(1) - Removing a key-value pair is constant time on average.

```dart live title="main.dart"
 void main() {
  Map<String, int> scores = {'Alice': 90, 'Bob': 85};

  // Accessing a value by key (O(1))
  print(scores['Alice']); // Output: 90

  // Adding a key-value pair (O(1))
  scores['Charlie'] = 92;
  print(scores); // Output: {Alice: 90, Bob: 85, Charlie: 92}

  // Removing a key-value pair (O(1))
  scores.remove('Bob');
  print(scores); // Output: {Alice: 90, Charlie: 92}
}
```

### Conclusion

Understanding the time complexity of operations on different collections helps in making informed decisions about which collection type to use based on performance requirements. Lists, Sets, and Maps offer different trade-offs in terms of efficiency for various operations, and selecting the right collection can significantly impact the performance of your Dart application.
