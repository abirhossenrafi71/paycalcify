import { searchAdzunaJobs, validateJobsSearchParams } from "@/lib/adzunaJobs";

export async function GET(request) {
  const validation = validateJobsSearchParams(request.nextUrl.searchParams);

  if (!validation.valid) {
    return Response.json(
      {
        error: validation.error,
        code: "INVALID_PARAMETERS",
      },
      {
        status: 400,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }

  const result = await searchAdzunaJobs(validation.params);

  if (!result.ok) {
    return Response.json(
      {
        error: result.error,
        code: result.code,
      },
      {
        status: result.status,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }

  return Response.json(
    {
      jobs: result.jobs,
      totalResults: result.totalResults,
      page: result.page,
      perPage: result.perPage,
      totalPages: result.totalPages,
      hasNextPage: result.hasNextPage,
      hasPrevPage: result.hasPrevPage,
      meanSalary: result.meanSalary,
      cached: result.cached,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    }
  );
}
