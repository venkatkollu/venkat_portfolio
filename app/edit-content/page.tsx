import Link from "next/link";

export default function EditContent() {
  return <main className="min-h-screen bg-[#080a12] px-6 py-20 text-[#f1f2f8]">
    <div className="mx-auto max-w-2xl">
      <p className="font-mono text-xs tracking-[.2em] text-violet-400">CONTENT GUIDE</p>
      <h1 className="mt-5 text-4xl font-semibold tracking-tight">Edit your portfolio</h1>
      <p className="mt-5 leading-8 text-[#999daf]">Update <code className="text-violet-300">content/profile.ts</code> to change your bio, skills, projects, experience, or LinkedIn activity. Add screenshots under <code className="text-violet-300">public/screenshots</code>.</p>
      <p className="mt-4 leading-8 text-[#999daf]">After editing, run <code className="text-violet-300">npm run build</code> and deploy the changes. The source content is bundled during the build.</p>
      <Link href="/" className="mt-8 inline-block text-sm text-violet-300 underline underline-offset-4">← Back to portfolio</Link>
    </div>
  </main>;
}
