import { adminContext } from "@/lib/church-admin";
import { themes } from "@/lib/themes";
import { SettingsForm } from "@/components/church-admin/SettingsForm";

export default async function SettingsPage() {
  const { tenant } = await adminContext();
  const themeList = Object.entries(themes).map(([id, t]) => ({ id, name: t.name, colors: [t.primary, t.accent, t.bg] }));
  return (
    <>
      <h1 style={{ fontSize: "1.8rem" }}>Settings</h1>
      <div style={{ maxWidth: 820 }}>
        <SettingsForm name={tenant.name} theme={tenant.theme} settings={tenant.settings} themes={themeList} />
      </div>
    </>
  );
}
