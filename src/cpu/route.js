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

const { Router } = require('express');
const { runBenchmarkController, createBenchmarkFromUrlController } = require('./controller');
const { checkRunningBenchmark } = require('./middleware')


const router = Router();

router.post('/', [checkRunningBenchmark], runBenchmarkController);
router.post('/createBenchmarkFromGeekbenchUrl', createBenchmarkFromUrlController);

module.exports = router;