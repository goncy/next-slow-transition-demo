import {cacheLife} from "next/cache"

export async function generateStaticParams() {
  return [
    { id: "1" },
    { id: "7" },
  ];
}

async function getTitle(id: string) {
  return new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve(`Test ISR 16 ${id}`);
    }, 10000);
  });
}

export default async function IdPage({params}: {params: Promise<{id: string}>}) {
  "use cache"

  const { id } = await params;
  
  const title = await getTitle(id);

  cacheLife("max")
  
  return (
    <main>
      <h1>{title}</h1>
      <p>Page {id}</p>
    </main>
  );
}
