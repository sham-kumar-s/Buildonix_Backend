import { Client, type IClient } from "./clients.model";
import { generateCustomId } from "../../utils/generateId";

export class ClientRepository {
  /**
   * Find client by email
   */
  static async findByEmail(email: string): Promise<IClient | null> {
    return Client.findOne({ email: email.toLowerCase() });
  }

  /**
   * Find or create client by email
   * @param email Client email
   * @param name Optional client name
   * @param source Where the client came from
   */
  static async findOrCreateByEmail(
    email: string,
    name?: string,
    source?: string
  ): Promise<IClient> {
    const existingClient = await this.findByEmail(email);

    if (existingClient) {
      // Add source if provided and not already present
      if (source && !existingClient.sources.includes(source)) {
        existingClient.sources.push(source);
        await existingClient.save();
      }
      return existingClient;
    }

    // Create new client
    const clientId = generateCustomId("CLI");
    const newClient = await Client.create({
      clientId,
      email: email.toLowerCase(),
      name: name || undefined,
      sources: source ? [source] : [],
    });

    return newClient;
  }

  /**
   * Find client by ID
   */
  static async findById(id: string): Promise<IClient | null> {
    return Client.findById(id);
  }

  /**
   * Find client by custom ID
   */
  static async findByCustomId(clientId: string): Promise<IClient | null> {
    return Client.findOne({ clientId });
  }
}
