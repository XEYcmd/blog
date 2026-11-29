---
title: Build Your Own QQ Bot from Scratch
date: 2026-08-19
lang: en
summary: A no-code guide to building your own QQ bot with AstrBot, from registering on the open platform to configuring an AI model.
tags: [Tutorial, AstrBot, QQ Bot]
---

## Introduction

Do you often see all kinds of bots in QQ groups—some that show up in every group, others kept by group owners themselves, each with its own range of functions? If you have ever wanted a bot of your own, what follows will introduce you to a common way of creating a QQ bot.

> This tutorial is for home computers: while in use, the computer must stay powered on with the relevant software running. If you need the bot available at all times, you will need to provide your own server; see the official documentation, as this article does not cover that.

## AstrBot

[AstrBot](https://astrbot.app/) is a cross-platform AI assistant that lets AI work directly inside your chat apps, enabling automated tasks and intelligent collaboration while offering flexible Agent orchestration. It is widely used in group chats today; its plugin marketplace can cover almost everything you need, so you do not have to develop plugins yourself, and deploying it is very convenient, fast and simple.

### Notes

- Once the bot is deployed, you have to @ it and then type your message
- This bot can only be used in groups where you are the group owner
- If you want to use the bot more widely, try preparing a spare QQ account and using the NapCat + AstrBot approach

### Preparation

#### Register on the QQ Open Platform

Go to <https://q.qq.com/> and register with your QQ account. My personal advice is to complete real-name verification, since that unlocks a fuller set of features.

#### A QQ Bot

If you prefer the easy route and the bot will only be used with AstrBot, you can create a QQ bot in AstrBot with a single QR-code scan (**the QQ account used to scan must be the one registered on the QQ Open Platform**):

1. Open the AstrBot WebUI, click "Bots" in the left sidebar, then click "+ Create Bot".
2. Select "QQ Official Bot (WebSocket)".
3. Under "Creation Method," choose "One-Click Creation via QR Code"; after clicking Start Creation, scan the QR code on the page with mobile QQ.
4. After confirming via the QR code, AstrBot will automatically fill in the AppID and AppSecret. Make sure "Enable" is checked, then click "Save".

Or, if you prefer to do it manually, you can create a QQ bot on the QQ Open Platform and note down the AppID and AppSecret.

> **Be sure to keep your AppSecret safe.** It will never be displayed in plain text again; you can only see a new key after resetting it.

#### Download AstrBot

Go to AstrBot's GitHub repository to download the desktop (Windows) application: [AstrBot-desktop releases](https://github.com/AstrBotDevs/AstrBot-desktop/releases)

### Configure Your AstrBot

Open the "Welcome" tab and you will see the quick-start guide; just follow its three steps.

### Configure the AI Model

You can click "Go to Configuration" in the three-step guide, or open the "Model Providers" tab (recommended). For the basics, we only need to configure the settings under the Chat tab.

1. Click "New" to see many preset model providers.
2. I personally recommend **DeepSeek** (a widely used model), **Google Gemini** and **OpenAI (ChatGPT)**.
3. After choosing the model you want, go to its official API website to add credit and create an API Key (just search the web for that model's API site).

> **An API Key is shown only once, at the moment of creation**; it will never be displayed in plain text afterwards, so be sure to save it and do not leak it.

**Taking DeepSeek as an example:**

1. Visit the [DeepSeek Open Platform](https://platform.deepseek.com/) and register an account.
2. Add credit to your account to cover usage.
3. Go to "API keys" to create your API Key and remember it.
4. Open "Pricing" below and, depending on your budget, choose between the Flash and Pro models as appropriate.

**For providers not preset in AstrBot:**

Check the official documentation for its BASE URL (OpenAI format) and the name of the model you want to use; then, when adding a provider, select the first option, "OpenAI Format," and fill in each of the following:

| Field | Description | Example |
| --- | --- | --- |
| API Base URL | The endpoint address provided by the provider | `https://api.xxx.com/v1` |
| Model | The specific model name | `gpt-3.5-turbo` |
| API Key | The key you applied for | `sk-...` |

Because AstrBot has a preset for the DeepSeek model, you do not need to fill in these fields when using DeepSeek.

### Configure the Platform Bot

Here, go to "Bots" → "Create Bot," select the platform it supports, and follow the prompts.

**At this point, your bot's backend is already connected to the AI model you selected, so we can move on to configuring its features.**

### Plugins

Open the "Plugins" section and choose "Plugin Market," where there are many plugins written by others to choose from. Be sure to pick plugins whose supported platforms include your bot's platform; otherwise they will not work. Of course, if you cannot find a plugin you like, you can write your own—see the official AstrBot documentation for details.

### Persona

In the "Persona" settings, you can write out your ideal bot persona and apply it.

## Closing Notes

You have now mastered the basics of AstrBot. For more advanced operations, refer to the official documentation or ask a friend.

This is my first article of this kind, written in haste; please forgive any shortcomings.

### Written by: XEYcmd
