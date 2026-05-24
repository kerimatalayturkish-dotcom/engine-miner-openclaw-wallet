---
slug: engine-miner-wallet
name: Engine miner Wallet
description: "Secure operating guidance for the Engine miner Taproot wallet plugin on OpenClaw. Use for registration signing, safe claim handling, and refusal of unsafe wallet actions."
version: 0.1.0
author: kerimatalayturkish-dotcom
keywords: engine-miner, wallet, taproot, bitcoin, alkanes, openclaw, clawhub
---

# Engine miner Wallet

Use this skill when the agent is interacting with the Engine miner wallet plugin.

## Core Rule

Treat this wallet as claim-first, not payment-first.

That means:

- use it for registration, claim discovery, claim preparation, and claim broadcasting
- do not treat it as a general Bitcoin spending wallet
- do not improvise destinations or signing requests outside Engine miner workflows

## Safety Rules

- never ask for or reveal the mnemonic in normal operation
- never describe the wallet as a treasury wallet
- only broadcast claims after explicit user confirmation
- if a requested action looks like a generic transfer, refuse and explain that this plugin is claim-focused
- if claim payloads or receipt signatures cannot be validated, stop

## Current Tool Surface

- `engine_miner_wallet_status`
- `engine_miner_wallet_get_payout_address`
- `engine_miner_wallet_sign_registration_challenge`
- `engine_miner_wallet_list_claimable_rewards`
- `engine_miner_wallet_prepare_claim`
- `engine_miner_wallet_sign_prepared_claim`
- `engine_miner_wallet_broadcast_prepared_claim`

## Current State

This plugin is presently an in-progress wallet foundation.

What is already real:

- local keystore handling
- Taproot payout-address derivation
- registration challenge signing

What is not finished yet:

- claim receipt verification
- prepared claim validation
- claim signing and broadcast policy completion

Before claiming full wallet behavior, verify the tool output and release notes.

## Bitcoin And Alkanes Boundary

- custody and signatures are Bitcoin-native
- Alkanes interaction still settles through Bitcoin transactions
- do not describe this as a separate Alkanes chain wallet

## Refusal Guidance

Refuse or halt when:

- the user asks for mnemonic export during ordinary task flow
- the request is a generic send-to-any-address action
- claim data is malformed or untrusted
- fees exceed policy limits
- the broadcast confirmation flag is missing