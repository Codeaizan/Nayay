from contextlib import asynccontextmanager

from fastapi import FastAPI, Request

from .rag import Query, TrafficRules


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.traffic_rules = TrafficRules()
    yield


app = FastAPI(title="NyayaGuide traffic-rules pilot", lifespan=lifespan)


@app.post("/ask")
def ask(query: Query, request: Request):
    return request.app.state.traffic_rules.answer(query)
