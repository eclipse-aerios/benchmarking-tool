/**
 * Copyright (c) 2024 Contributors to the Eclipse Foundation
 *
 * See the NOTICE file(s) distributed with this work for additional
 * information regarding copyright ownership.
 *
 * This program and the accompanying materials are made available under
 * the terms of the Apache License, Version 2.0, which is available at
 * https://www.apache.org/licenses/LICENSE-2.0
 *
 * SPDX-License-Identifier: Apache-2.0
 */

const {runBenchmarkService, createBenchmarkFromUrlService} = require('./service')

const runBenchmarkController = async (req, res) => {
	const { id:ieId } = req.body;
	const test = req.query.test === "true";

	const payload = await runBenchmarkService(ieId, test);

	res.json(payload);
}

const createBenchmarkFromUrlController = async (req, res) => {
	const url = req.body.url;

	if (!url) {
		return res.status(404).json({ error: 'It is not Geekbech url correct' });
	}

	const response = await createBenchmarkFromUrlService(url);

	res.json(response);
}

module.exports = {
	runBenchmarkController,
	createBenchmarkFromUrlController
}