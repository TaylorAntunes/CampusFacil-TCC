BEGIN;

-- Fail without deleting or guessing recipients for historical orphan records.
LOCK TABLE "notifications" IN SHARE ROW EXCLUSIVE MODE;
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM "notifications" n
    LEFT JOIN "users" u ON u.id = n."recipientId"
    WHERE u.id IS NULL
  ) THEN
    RAISE EXCEPTION 'Existem notificacoes sem usuario destinatario. Revisar os registros antes de aplicar a FK; nenhum registro foi removido.';
  END IF;
END $$;

CREATE INDEX "notifications_recipientId_idx" ON "notifications"("recipientId");
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_recipientId_fkey"
  FOREIGN KEY ("recipientId") REFERENCES "users"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;

COMMIT;
