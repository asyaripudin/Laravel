<?php
test('the root URL redirects to the API documentation',
function () { $response = $this->get('/');
 $response->assertRedirect('/api/swagger'); });

