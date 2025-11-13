export class APIError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 400
  ) {
    super(message);
    this.name = "APIError";
  }
}

export const handleAPIError = (error: unknown) => {
  if (error instanceof APIError) {
    return Response.json({ error: error.message }, { status: error.statusCode });
  }

  console.error("Unhandled error:", error);
  return Response.json({ error: "Internal Server Error" }, { status: 500 });
};
