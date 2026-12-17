/** Small line icons that sit inside headlines. */
const paths: Record<string, string> = {
  radio: "M4 9h16v11H4zM8 9l9-5M8 14.5h3M15.5 14.5a1.5 1.5 0 1 0 .01 0",
  screen: "M3 5h18v11H3zM9 20h6M12 16v4",
  team: "M8.5 10a3 3 0 1 0 0-.01M15.5 10a3 3 0 1 0 0-.01M3 20c.6-3 2.8-4.5 5.5-4.5S13.4 17 14 20M13.5 15.8c.6-.2 1.3-.3 2-.3 2.7 0 4.9 1.5 5.5 4.5",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  phone: "M6 3h3l1.5 5-2 1.3a11 11 0 0 0 6.2 6.2L16 13.5l5 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z",
  expand: "M14 4h6v6M10 20H4v-6M20 4l-6 6M4 20l6-6",
};
export default function Icon({ name, className }: { name: string; className?: string }) {
  return <svg className={`ico ${className ?? ""}`} viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>;
}
