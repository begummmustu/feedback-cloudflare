# Feedback Lens – Cloudflare PM Intern Prototype

This repository contains a lightweight prototype built for the
Cloudflare Product Manager Intern (Summer 2026) assignment.

## Problem
Product feedback arrives across many channels and is difficult for PMs
to analyze quickly for themes and sentiment.

## Solution
An AI agent–style workflow that converts raw feedback into concise
summaries and sentiment labels using Cloudflare Workers.

## Architecture
- Cloudflare Workers – request handling and orchestration
- Workers AI – feedback summarization and sentiment classification
- Workers KV – lightweight persistence for analyzed feedback

## Demo
The live prototype is deployed to Cloudflare Workers and can be accessed at:
https://wispy-thunder-813c.begumm-mustu.workers.dev
