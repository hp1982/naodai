import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6 text-foreground">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Electron Forge</Badge>
            <Badge variant="secondary">React 19</Badge>
            <Badge variant="secondary">Tailwind CSS v4</Badge>
            <Badge variant="outline">shadcn/ui</Badge>
          </div>
          <CardTitle className="text-xl">Naodai App 脚手架</CardTitle>
          <CardDescription>
            基于 Electron Forge 的 vite-typescript 模板，已集成 React、Tailwind CSS 与
            shadcn/ui。
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input placeholder="输入点什么..." />
          <p className="text-sm text-muted-foreground">
            这个页面由 src/App.tsx 渲染，使用 shadcn/ui 组件与 Tailwind 工具类构建。
          </p>
        </CardContent>
        <CardFooter className="justify-between">
          <Button variant="outline" onClick={() => setCount((c) => c - 1)}>
            减少
          </Button>
          <span className="text-sm font-medium tabular-nums">计数：{count}</span>
          <Button onClick={() => setCount((c) => c + 1)}>增加</Button>
        </CardFooter>
      </Card>
    </main>
  );
}
