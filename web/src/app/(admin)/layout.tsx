export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-full bg-canvas-raised text-fg-body">
      <div className="mx-auto max-w-container-content px-md py-xl">{children}</div>
    </div>
  );
}
