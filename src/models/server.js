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

const express = require('express')
const cors = require('cors');
const { buildLogger } = require('../plugins');
const logger = buildLogger('server.js');

class Server {

	constructor() {
		this.app = express();
		this.port = process.env.PORT || 3000;
		this.paths = {
			cpu: '/benchmark/v1/cpu',
			network: '/benchmark/v1/network',
		}
		this.middleWares();
		this.routes();
	}

	routes() {
		this.app.use(this.paths.cpu, require('../cpu/route'));
		this.app.use(this.paths.network, require('../network/route'));
	}

	middleWares() {
		// Cors
		this.app.use(cors());

		// Get and parse of Body
		this.app.use(express.json());

		// // Public path
		// this.app.use(express.static('public'));
	}

	listen() {
		this.app.listen(this.port, () => {
			logger.info(`BENCHMARKING TOOL | Server start on port: ${this.port}`);
		})
	}
}

module.exports = Server;