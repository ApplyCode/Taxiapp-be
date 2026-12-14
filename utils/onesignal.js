'use strict';

const axios = require('axios');

/**
 * Minimal OneSignal REST client (replaces onesignal-node / request).
 */
class Client {
  constructor(appId, apiKey) {
    this.appId = appId;
    this.apiKey = apiKey;
    this.http = axios.create({
      baseURL: 'https://onesignal.com/api/v1',
      headers: {
        Authorization: `Basic ${apiKey}`,
        'Content-Type': 'application/json'
      },
      timeout: 15000
    });
  }

  createNotification(notification) {
    return this.http.post('/notifications', {
      app_id: this.appId,
      ...notification
    });
  }
}

module.exports = { Client };
