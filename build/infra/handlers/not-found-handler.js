export function notFoundHandler(request, reply) {
    return reply.status(404).send({
        statusCode: 404,
        error: "Not Found",
        message: `Route ${request.method}:${request.url} not found`,
        timestamp: new Date().toISOString(),
    });
}
