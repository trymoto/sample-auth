## Example auth workflow using .NET and NextJS

### Production notes

Considering this is only a demo to outline approach, here are things to implement / change for production:
#### Backend
- DB setup to store encrypted credentials
- Scalable app architecture (e.g. HEX architecture)
- More sophisticated role-based authorization
- Sanitation of user input
- Logging, tracing
- OpenAPI schema generation

#### Frontend
- Secure token storage using httponly cookies
- Sdk for backend based on OpenAPI spec

### Deployment

There are a [few options](https://docs.cloud.google.com/dotnet/docs/deploy-dotnet-applications#choosing_a_deployment_option) for deployment on GCP: Cloud Run, GKE and Compute engine.

Preferred (for simplicity):
- .NET app on Cloud Run with API Gateway in front of it
- [NextJS app on Cloud Run](https://docs.cloud.google.com/run/docs/quickstarts/frameworks/deploy-nextjs-service) + Cloud CDN for static assets

### JWT Validation

If .NET app is deployed on Cloud Run behind API Gateway, then gateway can be configured to [cache public key](https://docs.cloud.google.com/api-gateway/docs/authenticating-users-jwt) (JWKS) for local validation.

