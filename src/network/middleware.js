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

const { buildLogger } = require('../plugins')
const config = require('./config');

const logger = buildLogger('network.middleware.js');

const checkRunningBenchmark = (req, res, next) => {
	if (config.isBenchMarkRunning) {
			logger.warn(`BENCHMARKING TOOL | Network | A benchmark is already in progress with ID: ${config.currentBenchMarkId}`);

			config.results[config.currentBenchMarkId].status.value = 'running';

			res.json(config.results[config.currentBenchMarkId]);
			return;
	}
	next();
}

module.exports = {
	checkRunningBenchmark
}