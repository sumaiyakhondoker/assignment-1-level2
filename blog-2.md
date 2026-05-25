# How do Generics allow you to build reusable components and functions that stay strictly typed regardless of the data structures passed in?

## What is generics?
Generics is a system that helps developers to create reusable functions, components and class  maintaining type safety in typescript. It gives a placeholder type(often used T as convention), which is replaced by the actual type when the reusable function or component is called with the actual type.

## What would happen if we don't use generics?
If we don't use generics, we have to write the same function or component many times for different types.  If we have to build a large-scale project,various types of usage may be required there. That's why there will be more duplication in our project codebase. That's why we need to use generics in our code.
 
### Without using generics
Suppose, we have created a function to get a value, the function will return the value which we have given to that function as a parameter. I have to write a separate function for each type because when I strictly write the 'type' of a parameter in the function, the function will not except any other type parameter without only that type parameter. Such as:
**For number type:**
```ts
function getNumber(value: number): number {
    return value
}

getNumber(10)
```

**For string type**
```ts
function getString(value: string): string {
    return value
}
getString('Nabila')

```

**For boolean type**
```ts
function getBooleanValue(value: boolean): boolean {
    return value
}
getBooleanValue(true)
```

## Benefits of using generics
Generics is used for making reusable components, functions and classes. It prevents duplication from our codebase. If we use generics in our project we don't need to write separate functions for separate types. That's why our codebase remains clean. 

## How to create a generic function and how to use it
We can create a reusable function using a placeholder type(T), the parameter of the function will be the 'T' type, the return value will be  'T' type. When we call that function mentioning the actual type of parameter inside the angle bracket (<>)  of generics, the placeholder type(T) will be replaced with the actual type by typescript and then returns the output value.
Example:
```ts
function getValue<T>(inputValue: T): T{
return inputValue;
}

getValue<number>(10) 
getValue<string>('next level web development')
getValue<boolean>(true)
```
In the above, when we call the 'getValue<number>(10)' function, typescript replaces the placeholder 'T' with the type of parameter 'number'. Again when we call the 'getValue<string>('next level web development')' function, typescript replaces the placeholder 'T' with the type of parameter 'string'. After that, when  we call the 'getValue<boolean>(true)' function, typescript replaces the placeholder 'T' with the type of parameter 'boolean'. That's why we don't need to create separate functions for separate types after using generics. We can use the same function for multiple types of parameters using generics.
Besides this, we can get any type of array's first element by one function using generics.
Such as: 
```ts
function getFirstItem<T>(array: T[]): T {
    return array[0]
}

getFirstItem<string>(['Nabila', 'sabiha'])
getFirstItem<number>([1,2,4,3,5])
getFirstItem<boolean>([true, false])
```
Here we can give any type of array, with its type inside the angle bracket(<>). As we have created a generic function, we can get all types of arrays first element using only that function.

Thus, generics help developers to create reusable functions. We can also use generics for creating reusable components and classes preventing duplications in our codebase. 

## How generics give type safety
When I have called the 'getValue<T>(...)' function with a type  'number' inside the angle bracket (<>) and given a number as parameter,  typescript knows that it is  a 'number' type parameter and remembers that. After calling the function giving a 'number' type parameter, and store it in one variable name 'result' and then if we want to use the toUpperCase() method with the 'result' variable it will throw an error, because typescript keeps in mind that, user has given 'number' type parameter through the generic function, and typescript knows that toUpperCase()  method is only used with 'string' type variable, not with 'number' type variable. So, it gives an error in the codebase.
Example:
```ts
function getValue<T>(value:T):T{
return value
}

const result = getValue<number>(10) 
result.toUppercase()  //error
result.toFixed(1)  // correct
```

Similarly,  if we call the function with 'string' or 'boolean' type parameter and store it in a variable name 'output' and want to use the toFixed() method with it, it will give an error, because the toFixed() method is only used with 'number' type variable, not with 'string' or 'boolean' types. So, it will show an error.
Example:
```ts
function getValue<T>(value:T):T{
return value
}

const output = getValue<string>('next level web development')
const output = getValue<boolean>(false)
output.toFixed(2)  //error
output.toUpperCase()  //correct
```
Thus generics give type safety.

**Facilities of generics**
Generics gives developers many facilities.
Like:
- Helps to create reusable functions,  components and classes 
- Gives Type safety
- Prevents code duplication

Thus, Generics allow us to build reusable components and functions that stay strictly typed regardless of the data structures passed in.





