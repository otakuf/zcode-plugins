// Расширение «Продолжить работу»: кнопка в чате (слот composer.status),
// которая отправляет настраиваемый промпт в текущую сессию.
// Название кнопки, подсказка и текст промпта задаются в настройках плагина
// (Settings → Plugins → continue-work-button → Configure).

const DEFAULTS = {
  label: "Продолжить",
  tooltip: "Продолжить работу",
  prompt: "Продолжить работу",
};

const SLOT_ITEM_ID = "continue-btn";

// В зависимости от версии хоста значения userConfig могут лежать под
// разными ключами — проверяем все варианты.
function configKey(name) {
  return [
    name,
    `user_config.${name}`,
    `continue-work-button.${name}`,
  ];
}

async function readConfig(ctx) {
  const config = { ...DEFAULTS };
  try {
    const { values } = await ctx.settings.get();
    for (const name of Object.keys(DEFAULTS)) {
      for (const key of configKey(name)) {
        const value = values?.[key];
        if (typeof value === "string" && value.trim().length > 0) {
          config[name] = value;
          break;
        }
      }
    }
  } catch (error) {
    ctx.log.warn(
      `continue-work-button: не удалось прочитать настройки (${error instanceof Error ? error.message : String(error)}), используются значения по умолчанию`,
    );
  }
  return config;
}

export function activate(ctx) {
  // Обновляет вид кнопки по актуальным настройкам.
  const applyButton = async () => {
    const config = await readConfig(ctx);
    ctx.slots.update(
      SLOT_ITEM_ID,
      {
        text: config.label.slice(0, 40),
        tooltip: config.tooltip.slice(0, 200),
        visible: true,
      },
      "app",
    );
  };

  ctx.commands.register("continue", async ({ scope }) => {
    const sessionId = scope && scope.kind === "session" ? scope.sessionId : undefined;
    if (!sessionId) {
      ctx.log.warn("continue-work-button: кнопка нажата вне активной сессии — промпт не отправлен");
      return;
    }

    // Промпт читаем при каждом нажатии, чтобы всегда отправлять актуальный.
    const { prompt } = await readConfig(ctx);
    try {
      await ctx.sessions.sendToSession({ sessionId, prompt });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      ctx.log.error(`continue-work-button: не удалось отправить промпт (${message})`);
      throw error;
    }
  });

  void applyButton();

  // Живое обновление кнопки при изменении настроек плагина.
  try {
    ctx.settings.onDidChange(() => {
      void applyButton();
    });
  } catch (error) {
    ctx.log.warn(
      `continue-work-button: подписка на изменения настроек недоступна (${error instanceof Error ? error.message : String(error)})`,
    );
  }
}

export function deactivate() {
  // без постоянных ресурсов
}
