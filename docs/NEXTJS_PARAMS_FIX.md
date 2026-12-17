# Next.js 15+ Params Promise Fix

## Problem
In Next.js 15 and later, dynamic route `params` are now returned as a Promise and must be awaited before accessing properties.

## Error Example
```
Error: Route "/magazine/[id]" used `params.id`. `params` is a Promise and must be unwrapped with `await` or `React.use()` before accessing its properties.
```

## Wrong Code (Before)
```typescript
export async function generateMetadata({ params }: { params: { id: string } }) {
  const article = await prisma.news_articles.findUnique({
    where: { id: params.id }, // ❌ Error: params.id is undefined
  })
}

export default async function Page({ params }: { params: { id: string } }) {
  const data = await getData(params.id) // ❌ Error: params.id is undefined
}
```

## Correct Code (After)
```typescript
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params // ✅ Await params first
  const article = await prisma.news_articles.findUnique({
    where: { id },
  })
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params // ✅ Await params first
  const data = await getData(id)
}
```

## Key Changes
1. Change params type from `{ id: string }` to `Promise<{ id: string }>`
2. Add `await params` at the start of the function
3. Destructure the parameter: `const { id } = await params`
4. Use the destructured variable instead of `params.id`

## When to Apply
- All dynamic route pages: `[id]/page.tsx`, `[slug]/page.tsx`, etc.
- Both `generateMetadata()` and the page component function
- Any function that receives `params` from Next.js routing

## Reference
- [Next.js Docs: Async Dynamic APIs](https://nextjs.org/docs/messages/sync-dynamic-apis)
