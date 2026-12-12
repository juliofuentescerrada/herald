# The reset-and-seed job (m4-images D-1, D-2): the output of `dotnet publish tools/Herald.Seed -c Release -o out/seed`.
# ASP.NET Core's runtime, because the tool runs the host in process.
FROM mcr.microsoft.com/dotnet/aspnet:10.0@sha256:e4f02c02f087efd118ac2d279306df7ef2c686945dd9e42e53a5666564830cd7
WORKDIR /app
COPY out/seed/ ./
USER $APP_UID
ENTRYPOINT ["dotnet", "Herald.Seed.dll"]
