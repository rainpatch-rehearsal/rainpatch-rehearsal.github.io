import { createServer } from 'node:http';
import _ from 'lodash';

const menu = { monday: 'jollof rice', tuesday: 'lentil soup' };

createServer(async (request, response) => {
	if (request.method === 'POST') {
		let body = '';
		for await (const chunk of request) body += chunk;
		_.merge(menu, JSON.parse(body));
	}
	response.setHeader('content-type', 'application/json');
	response.end(JSON.stringify(menu));
}).listen(3000, '127.0.0.1');
