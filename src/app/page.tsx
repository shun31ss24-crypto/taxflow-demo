import { Header } from '@/components/shared/Header';
import { DemoContainer } from '@/components/demo/DemoContainer';

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-slate-50">
      <Header />
      <DemoContainer />
    </div>
  );
}
