---
title: A better Hello World
date: 2024-04-23
tags: [Software Development]
style: fill
description: A different "hello world" to demonstrate language features better.
---

Source: [Rico Sta. Cruz](https://ricostacruz.com/til/a-better-hello-world)

The "Hello world" program is usually the first introduction to any programming language. It looks like this in C:

```c
/* hello.c */
#include <stdio.h>

int main(int argc, char *argv[]) {
  printf("Hello, world!");
  return 0;
}
```

It demonstrates the minimum amount you need to write a C program. In more modern languages however, this example isn't as useful anymore. Here's the same example in Python:

```python
# hello.py
print("Hello, world!")
```

## A better hello world

In modern languages, a slightly richer "hello world" shows off more syntax at a glance:

```js
// hello.js
function getGreeting(name) {
  return `Hello, ${name}!`;
}

const message = getGreeting("world");
console.log(message);
```

This simple example demonstrates a few more things than printing strings:

- Writing a function with an argument
- Returning values from functions
- Using variables
- Naming conventions (`camelCase` vs `snake_case`)
- String interpolation
- Comments
