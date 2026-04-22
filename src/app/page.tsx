import { DemoContainer } from '@/components/demo/DemoContainer';

export default function Home() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <div className="shrink-0 h-10 flex items-center px-5 bg-white border-b">
        <p className="text-xs text-gray-400">
          左のLINEで書類を送信すると、右のダッシュボードがリアルタイムで更新されます
        </p>
      </div>
      <DemoContainer />
    </div>
  );
}
