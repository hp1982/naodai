import { useState } from 'react';
import { Activity, BrainCircuit, CircleHelp } from 'lucide-react';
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
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { TooltipProvider } from '@/components/ui/tooltip';

const NAV_ITEMS = [
  { id: 'model', label: '模型', icon: BrainCircuit },
  { id: 'monitor', label: '监控', icon: Activity },
  { id: 'help', label: '帮助', icon: CircleHelp },
] as const;

type ViewId = (typeof NAV_ITEMS)[number]['id'];

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('model');
  const [count, setCount] = useState(0);
  const activeLabel = NAV_ITEMS.find((item) => item.id === activeView)?.label;

  return (
    <TooltipProvider>
      <SidebarProvider>
        <Sidebar collapsible="icon">
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" tooltip="Naodai">
                  <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                    <BrainCircuit className="size-4" />
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold">Naodai App</span>
                    <span className="truncate text-xs">脑呆</span>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>导航</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {NAV_ITEMS.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        isActive={activeView === item.id}
                        tooltip={item.label}
                        onClick={() => setActiveView(item.id)}
                      >
                        <item.icon />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarRail />
        </Sidebar>
        <SidebarInset>
          <header className="flex h-12 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger />
            <span className="text-sm font-medium">{activeLabel}</span>
          </header>
          <main className="flex flex-1 items-center justify-center p-6">
            {activeView === 'model' && (
              <Card className="w-full max-w-md">
                <CardHeader>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>Electron Forge</Badge>
                    <Badge variant="secondary">React 19</Badge>
                    <Badge variant="secondary">Tailwind CSS v4</Badge>
                    <Badge variant="outline">shadcn/ui</Badge>
                  </div>
                  <CardTitle className="text-xl">Naodai App</CardTitle>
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
            )}
            {activeView === 'monitor' && (
              <Card className="w-full max-w-md">
                <CardHeader>
                  <CardTitle>监控</CardTitle>
                  <CardDescription>系统与模型运行监控面板（待实现）。</CardDescription>
                </CardHeader>
              </Card>
            )}
            {activeView === 'help' && (
              <Card className="w-full max-w-md">
                <CardHeader>
                  <CardTitle>帮助</CardTitle>
                  <CardDescription>使用说明与文档（待实现）。</CardDescription>
                </CardHeader>
              </Card>
            )}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
