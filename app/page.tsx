import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Test ISR 16</h1>
      <ul className="list-disc list-inside">
        <li className="h-screen"><Link href="/p/1">Page 1</Link></li>
        <li className="h-screen"><Link href="/p/2">Page 2</Link></li>
        <li className="h-screen"><Link href="/p/3">Page 3</Link></li>
        <li className="h-screen"><Link href="/p/4">Page 4</Link></li>
        <li className="h-screen"><Link href="/p/5">Page 5</Link></li>
        <li className="h-screen"><Link href="/p/6">Page 6</Link></li>
        <li className="h-screen"><Link href="/p/7">Page 7</Link></li>
        <li className="h-screen"><Link href="/p/8">Page 8</Link></li>
        <li className="h-screen"><Link href="/p/9">Page 9</Link></li>
        <li className="h-screen"><Link href="/p/10">Page 10</Link></li>
      </ul>
    </main>
  );
}
