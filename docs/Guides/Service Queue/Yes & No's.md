A single-page list of acceptable use and practical expectations for the Service Queue. If something isn’t repeatable or needs troubleshooting, ask first.

## Yes

- Use CI/CD for automated deployments and menial, repeatable tasks.
- Use the sample [`.yml` files in the repository](https://github.com/lemeow125/Service_Queue) as starters for Woodpecker pipelines.
- Prefer Woodpecker over GitHub Actions or similar platforms for hosted frontend/backend apps.
- Reach out if a pipeline needs troubleshooting or if the task is not repeatable.
- Expect shared, first-come-first-serve resources; outline specific bandwidth or resource requirements in your request if they matter.
- Use the provided Borg backups as a safety net; snapshots are taken every 8 hours to two or more local locations.
- Keep relayed-service devices running continuously and on a stable connection if your services need to stay reachable.
- Forward the required TCP/UDP ports when serving game servers through the relay.
- Run relayed services on bare metal via XAMPP or similar if you don’t want Docker.
- Declare specific ISP/bandwidth requirements in your request if the default traffic pinning matters for your service.

## No

- Don’t use the provided Woodpecker CI/CD for remote code execution.
- Don’t use Woodpecker for one-off tasks, troubleshooting, or anything that isn’t part of a repeatable deployment/menial automation flow.
- Don’t use Woodpecker to run arbitrary commands or scripts outside your deployment/menial automation process.
- Don’t assume dedicated CPU, RAM, storage, or bandwidth; resources are shared across the assigned server node.
- Don’t assume traffic will be pinned to a specific ISP unless you’ve outlined that requirement in your request.
- Don’t expect instant restoration from backups.
- Don’t rely on the relay if your own device/connection is intermittently offline; your subdomains will be intermittently unavailable.
- Don’t expose arbitrary ports through the relay and properly set up your firewall; only the required forwarded TCP/UDP ports will work. Block everything else.