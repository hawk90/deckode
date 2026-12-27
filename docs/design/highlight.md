# Code highlighting (D-005)

A language is one TypeScript file.

```ts
export default defineLanguage({
  name: 'cuda',
  aliases: ['cu', 'cuh'],
  extends: 'cpp',
  words: {
    qualifier: '__global__ __device__ __shared__',
    builtin: 'threadIdx blockIdx blockDim',
    api: 'cudaMalloc cudaFree cudaMemcpy',
  },
})
```

Shiki gives tokens and scopes, `words` changes the kind of matching tokens outside strings and comments, and each kind
becomes a CSS class. Probe results are in the notes of `HL-001`.

## Open

- Class names for token kinds (part of `THM-002`).
- Whether wrong base scopes, such as a CUDA function definition scoped as a call, matter enough to fix.
