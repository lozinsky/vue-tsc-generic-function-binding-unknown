# vue-tsc-generic-function-binding-unknown

https://github.com/vuejs/language-tools/issues/6407

## Steps

1. Run `npm i`
2. Run `npm run reproduce`

## Actual result

```
vue-tsc@3.3.11: OK

vue-tsc@3.3.12: FAIL
src/App.vue(10,37): error TS2322: Type '(value: number) => void' is not assignable to type '(value: unknown) => void'.
  Types of parameters 'value' and 'value' are incompatible.
    Type 'unknown' is not assignable to type 'number'.

vue-tsc@3.3.14: FAIL
src/App.vue(10,37): error TS2322: Type '(value: number) => void' is not assignable to type '(value: unknown) => void'.
  Types of parameters 'value' and 'value' are incompatible.
    Type 'unknown' is not assignable to type 'number'.
```

## Expected result

There should be no errors: `T` is inferred as `number`, as in vue-tsc@3.3.11.
