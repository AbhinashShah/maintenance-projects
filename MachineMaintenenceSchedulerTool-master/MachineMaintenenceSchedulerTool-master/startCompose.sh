set -e

cd ./machine-service &&
./gradlew clean bootJar &&

cd ../ &&

cd ./maintenance-service &&
./gradlew clean bootJar &&

cd ../ &&

cd ./api-gateway &&
./gradlew clean bootJar &&

cd ../ &&

podman compose -f compose.yml up -d --build --force-recreate --remove-orphans

