export function Greeting({ ready }: { ready: boolean }) {
  return (
    <>
      {t("Hello")}
      {i18n.t("Hello")}
      <Trans>
        Hello <strong>friend</strong>
        <span title="More information">{ready ? "Ready now" : "Please wait"}</span>
      </Trans>
      <p>Hello</p>
    </>
  );
}
