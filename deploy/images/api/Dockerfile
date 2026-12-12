# The host (m4-images D-1 to D-3): the output of `dotnet publish src/Herald.Host -c Release -o out/api`, nothing from tools/ or tests/.
FROM mcr.microsoft.com/dotnet/aspnet:10.0@sha256:e4f02c02f087efd118ac2d279306df7ef2c686945dd9e42e53a5666564830cd7
WORKDIR /app
COPY out/api/ ./
USER $APP_UID
ENTRYPOINT ["dotnet", "Herald.Host.dll"]
