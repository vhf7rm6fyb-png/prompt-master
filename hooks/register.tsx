import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Draft } from '../types'

const isBusy = atom({ plugin: 'prompt-master', key: 'isBusy' } as const, false)
const previous = atom({ plugin: 'prompt-master', key: 'previous' } as const, null as Draft)

const SYSTEM = `Tu es "Prompt master", un expert en rédaction de prompts pour Claude.
On te donne une demande écrite en vrac. Réécris-la en un prompt clair, en français (sauf si la demande est dans une autre langue), avec exactement ces sections Markdown :

# Rôle
# Contexte
# Tâche
# Contraintes
# Format attendu

Règles :
- Déduis le rôle d'expert le plus pertinent.
- Conserve fidèlement l'intention et toutes les précisions de l'auteur ; n'invente aucun fait.
- Quand une information importante manque, écris [à préciser : ...] à l'endroit voulu.
- Dans Contraintes, ajoute : « Si une information essentielle manque, pose-moi d'abord les questions nécessaires. »
- Réponds UNIQUEMENT par le prompt réécrit, sans préambule ni commentaire.`

export const register: Register = on => {
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) return next(e)
    const { Box, Button, Text } = $.ui.resolve(e)
    const busy = await read($, isBusy)
    const prev = await read($, previous)

    const run = async () => {
      if (await read($, isBusy)) return
      const { text } = await $.prompt.read()
      const draft = text.trim()
      if (!draft) {
        $.ui.toast('Prompt master : écrivez d’abord votre demande dans la zone de saisie.')
        return
      }
      await update($, isBusy, () => true)
      $.ui.status('Prompt master : reformulation…')
      try {
        const r = await $.model.complete({
          model: 'sonnet',
          system: SYSTEM,
          prompt: `Demande à reformuler :\n\n${draft}`,
          maxTokens: 2048,
          effort: 'low',
        })
        if (r.isAnswered && r.text.trim()) {
          await update($, previous, () => text)
          await $.prompt.fill({ text: r.text.trim(), mode: 'replace' })
          $.ui.toast('Prompt master : prompt restructuré. Relisez-le puis envoyez.')
        } else {
          $.ui.toast('Prompt master : pas de réponse de Claude, réessayez.')
        }
      } finally {
        $.ui.status(undefined)
        await update($, isBusy, () => false)
      }
    }

    const undo = async () => {
      const p = await read($, previous)
      if (p === null) return
      await $.prompt.fill({ text: p, mode: 'replace' })
      await update($, previous, () => null)
    }

    return (
      <Box>
        {busy ? (
          <Text dimColor>✨ Prompt master : reformulation en cours…</Text>
        ) : (
          <Button key="pm" label="✨ Prompt master" onPress={run} />
        )}
        {prev !== null && !busy ? (
          <Button key="undo" label="↩ Revenir à mon texte" onPress={undo} />
        ) : null}
      </Box>
    )
  })

  // Le texte d'origine n'a plus lieu d'être restauré une fois la demande envoyée.
  on('prompt.submit', ($, e, next) => {
    void update($, previous, () => null).catch(() => {})
    return next(e)
  })
}
