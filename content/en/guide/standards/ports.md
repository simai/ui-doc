---
title: "Ports and test suites"
description: "Learn how host ports are declared and tested, what a reference host verifies, and which ports ship with SIMAI Framework."
---

# Ports and test suites

A **host port** declares the interface between a dynamic composite component and an application. Applications written in any language can look up the data a component accepts and the operations it requests, then demonstrate support by running the port’s conformance kit.

## Port declaration

Each port has a `port.json` file in the Core contracts. Each version has its own directory containing the declaration and conformance kit: `src/core/contracts/ports/<port>/<version>/` in the framework sources and `distr/core/contracts/ports/<port>/<version>/` in the `ui` distribution. The framework ships ports and kits even when product components are their consumers. A declaration describes:

- **Capabilities** that a host can optionally provide to an individual instance.
- **Data** accepted by the component, defined by closed schemas.
- **Intents** the component can request, with possible host responses: applied, conflict with the current revision, refused with a reason, or unavailable.
- **Settings** specifying which layers are persisted.
- **Conformance kit** (`conformance`), including its reference, hash, and case count.
- **Compatibility** with other port versions.

A separate port schema defines the declaration format, `simai.composite.host-port`. The kit sits alongside `port.json`, with its manifest at `kit/manifest.json` and its test cases under `kit/cases/`. For example, the data view port declaration and kit for version 1.12.0 are at `distr/core/contracts/ports/simai.dataview-port/1.12.0/port.json` and `distr/core/contracts/ports/simai.dataview-port/1.12.0/kit/manifest.json`.

## Conformance kit

A **conformance kit** contains sample data, intents raised by the component, and expected host responses, including conflicts, refusals, and permission denials.

The kit is **transport-independent**. It specifies data and responses without prescribing endpoints or wire formats. A PHP application, Node server, or test stub can run the same kit.

Application requirements:

- Claim support for a port version only after passing the kit for that version.
- Record the kit version, the application’s own revision, and the test result.

## Reference host

A **reference host** is a small host implementation in the component tests. The component owner, whether the framework or a product team, runs the kit against it. This catches interface failures at the source. Products need not pass a case that the reference host itself fails.

The component owner’s gate also verifies:

- The port declaration against its schema.
- The port’s bytes against the manifest pin.
- Each intent against an event declared by the component.
- The kit hash against the kit itself.

## Published ports

The published ports cover data views (`simai.dataview-port`), property views (`simai.property-view-port`), admin navigation (`simai.admin-navigation-port`), chat (`simai.chat-port`), and search (`simai.search-port`). The first four serve composite smart components in [product component packages](/en/guide/introduction/structure/#product-component-packages). The search port serves [`sf-search`](/en/smart/composite/search/#custom-results-source) in the framework release. The framework ships the ports and kits so applications can implement and test a host against the public contract. Each port version has its own kit. See the [standards map](/en/guide/standards/map/#standard-levels) for current versions. All published versions are available in the `ui` distribution under `distr/core/contracts/ports/<port>/<version>/`.

A host port adapts data for the component. Composition routing ports serve a different purpose: they carry typed values between components. See [Roles and connections](/en/guide/smart-components/assemblies/#roles-and-connections) and [Composite component in a layout](/en/guide/layouts/building/composite-smart-component/).

## See also

- [Host port standard](/en/guide/standards/map/#host-port-simai-composite-host-port) describes the requirements of `simai.composite-host-port`.
- [Server data](/en/guide/smart-components/data/) covers host ports in smart components.
- [How projects check their use of the framework](/en/guide/standards/project-checks/) explains how to confirm port support.
