---
title: "Perfil"
description: "O usuário salva seus dados pessoais por um botão, vê as alterações de aparência imediatamente e gerencia a senha e as sessões em ações separadas."
---

# Perfil

Na página de perfil, deixe claro quando cada alteração entra em vigor. Os dados pessoais só são gravados ao clicar em “Salvar”. As preferências de aparência são aplicadas imediatamente. As ações de segurança, como alterar a senha e encerrar sessões, têm botões próprios.

## Exemplo

Altere o e-mail e clique em “Salvar”. Durante a gravação, o botão indica que o envio está em andamento. Quando termina, aparece uma mensagem como “Salvo às 14:35”. Ao mudar o tema, a aparência é atualizada na hora. O botão “Sair dos outros dispositivos” pede confirmação na própria linha.

:::example {id="recipes/profile/overview" label="Perfil" preview=sandbox log="saved look password sign-out" log_open=false}
:::

## Quando usar

- Para editar dados pessoais, como nome, e-mail de acesso e telefone.
- Para escolher preferências individuais, como tema e densidade das tabelas.

O menu do usuário, acessível pelo avatar na parte inferior da barra de navegação, também permite ajustar o tema, o idioma e o tamanho do texto. Esses atalhos aplicam as alterações imediatamente. O perfil reúne todas as opções.

## Três seções

- **Dados pessoais.** Use `sf-form` com `guard` e um botão “Salvar”. Durante a gravação, defina `busy` e, após a resposta, chame `saved()`. O campo `propertyType: "email"` valida o endereço, ativa o teclado de e-mail e oferece o preenchimento automático do navegador por meio de `autocomplete="email"`.
- **Aparência.** Em um formulário separado, use `sf-form apply="instant"`. Cada alteração entra em vigor sem botão de envio. Uma linha abaixo do formulário confirma: “Alteração aplicada.”
- **Acesso e segurança.** Coloque um botão no fim de cada linha. “Alterar senha” abre uma etapa própria. “Sair dos outros dispositivos” pede confirmação na mesma linha com `sf-confirm appearance="inline" status="danger"`.

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Dados pessoais | [Formulário](/pt-br/smart/forms/form/) | `labels="start"`, `guard` e campos dos tipos `string`, `email` e `phone` |
| Aparência | [Formulário](/pt-br/smart/forms/form/) | `apply="instant"`; use `choice` com `template: "buttons"` para o tema e `boolean` para a densidade |
| Acesso e sessões | [Botão](/pt-br/smart/actions/buttons/), [confirmação](/pt-br/smart/actions/confirm/) | `appearance="outline"` no botão; ao encerrar outras sessões, peça confirmação na linha com `status="danger"` |

## Boas práticas

- **Separe alterações imediatas de alterações que precisam ser salvas.** Assim, o usuário sabe quais preferências já estão em vigor e quais aguardam o botão “Salvar”.
- **Dê à senha um fluxo próprio.** Solicite a senha atual nessa etapa. Um campo de senha no formulário geral poderia ser salvo por engano junto com o nome.
- **Use o tipo de campo `email`.** Ele já oferece validação de endereço, teclado adequado e preenchimento automático do navegador.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: perfil.
1. Dados pessoais: sf-form labels="start" guard. Em sf-form-submit, chame preventDefault(), defina form.busy = true e, após a resposta, chame form.saved().
2. Use propertyType "email" para e-mail e "phone" para telefone.
3. Coloque a aparência em outro sf-form com apply="instant". As alterações são imediatas, sem botão de envio.
4. Use linhas com botões próprios para senha e sessões. Para sair dos outros dispositivos, use sf-confirm appearance="inline" status="danger". -->
<sf-form labels="start" guard label="Dados pessoais">
  <script type="application/json" data-sf-settings>
    {"fields": [
       {"key": "name", "label": "Nome", "propertyType": "string", "required": true},
       {"key": "mail", "label": "E-mail", "propertyType": "email", "required": true}],
     "value": {"name": "Ana Costa", "mail": "ana@example.com.br"}}
  </script>
</sf-form>
```
