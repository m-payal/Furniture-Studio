import data from "@/data/trends.json"
export function GET() {
  return Response.json(data)
}
