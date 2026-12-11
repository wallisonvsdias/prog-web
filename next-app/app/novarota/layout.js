import Link from "next/link";

export default function NovaRotaLayout({ children }) {
  return (
    <div>
      <div className="subnav">
        <span className="subnav-label">Layout de /novarota:</span>
        <Link href="/novarota">Página Principal</Link>
        <Link href="/novarota/subrota">Subrota</Link>
      </div>
      {children}
    </div>
  );
}
