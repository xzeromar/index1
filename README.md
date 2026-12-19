# Order App -- Automated Testing Pipeline

A small order-management application built with **Java 25**, **Spring
Boot**, and **Maven**. It provides a web form for placing orders and a
REST API for creating and retrieving them. The repository also includes
**Playwright** end-to-end tests and a **GitHub Actions** workflow.

## Project Goals

The goal of this project is to check the application at different levels
and automate the available checks through a CI pipeline:

- **API testing:** check the REST endpoints, HTTP status codes, and response data.
- **UI testing:** check the order form from the user's point of view.
- **Continuous Integration:** run the configured checks automatically on GitHub.

> **Testing status:** Unit tests with JUnit 5 and Mockito have **not been implemented yet** in this project. The current test work focuses on Playwright API tests. Do not interpret the presence of the JUnit/Mockito dependencies in `pom.xml` as proof that unit tests have been written.

## Technologies

| Technology | Purpose |
|---|---|
| Java 25 | Backend programming language |
| Spring Boot | Backend application and REST API |
| Maven | Build and dependency management |
| JUnit 5 | Java unit-testing framework (not implemented yet) |
| Mockito | Mocking dependencies in unit tests (not implemented yet) |
| Playwright | API and browser-based end-to-end testing |
| GitHub Actions | Continuous integration workflow |

## Project Structure

```text
.
├── backend/
│   ├── src/main/java/com/example/order/
│   │   ├── OrderApplication.java
│   │   ├── Order.java
│   │   ├── OrderRequest.java
│   │   ├── OrderController.java
│   │   ├── OrderService.java
│   │   ├── PaymentGateway.java
│   │   └── SimulatedPaymentGateway.java
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── static/index.html
│   └── pom.xml
├── e2e/
│   ├── tests/
│   │   ├── api/
│   │   └── ui/
│   ├── package.json
│   └── playwright.config.ts
└── .github/
    └── workflows/
        └── ci.yml
```

## Application Overview

The application allows a customer to submit an order using three values:

- `customerId`: the customer's identifier.
- `quantity`: the number of items.
- `unitPrice`: the price of one item.

The backend validates the input, calculates the order total, calls the
payment gateway, and returns an order with an ID and a payment status.

The included `SimulatedPaymentGateway` is a simple stand-in for a real
payment provider. It does not process real payments.

## Business Rules

The expected business rules are:

1. A customer ID is required and cannot be blank.
2. Quantity must be greater than zero.
3. Unit price must be greater than zero.
4. A 10% discount applies only when the subtotal is greater than 100.

The calculation is:

```text
subtotal = quantity × unitPrice

if subtotal > 100:
    total = subtotal × 0.90
else:
    total = subtotal
```

For example, if a customer orders 2 items at 30 each:

```text
subtotal = 2 × 30 = 60
total = 60
```

If the subtotal is exactly 100, the expected total remains 100 because
the discount applies only above 100.

## REST API

The backend exposes these endpoints:

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/orders` | Create a new order |
| `GET` | `/api/orders/{id}` | Retrieve an order by its ID |

### Create an order

Request:

```http
POST /api/orders
Content-Type: application/json
```

```json
{
  "customerId": "C-1",
  "quantity": 2,
  "unitPrice": 30
}
```

A successful creation returns HTTP `201 Created` and an order response
containing fields such as `id`, `customerId`, `quantity`, `unitPrice`,
`total`, and `status`.

### Retrieve an order

```http
GET /api/orders/{id}
```

- Returns HTTP `200 OK` when the order exists.
- Returns HTTP `404 Not Found` when the order does not exist.

Invalid order input is expected to return HTTP `400 Bad Request`.

## Run the Application Locally

### Requirements

- Java 25
- Maven
- Node.js and npm

### 1. Start the backend

Open a terminal and run:

```bash
cd backend
mvn spring-boot:run
```

The application starts at:

```text
http://localhost:8080
```

Open that address in a browser to use the order form.

### 2. Install Playwright dependencies

Open a second terminal:

```bash
cd e2e
npm install
npx playwright install chromium
```

### 3. Run the Playwright tests

Run all configured Playwright tests:

```bash
npx playwright test
```

Run API tests only:

```bash
npm run test:api
```

Run UI tests only:

```bash
npm run test:ui
```

Open the HTML test report:

```bash
npm run report
```

The backend must be running on port `8080` before running the end-to-end
tests.

## Testing Overview

### API Tests

The API tests use Playwright's `request` fixture to send HTTP requests
directly to the backend. The current API test cases cover:

- Creating a valid order and checking the response.
- Checking the discount boundary at a subtotal of 100.
- Rejecting an empty customer ID.
- Rejecting a quantity of zero.
- Returning 404 for an unknown order ID.
- Retrieving an order after it has been created.

### UI Tests

The UI tests are intended to exercise the order form in a browser. The
assignment asks for two scenarios:

1. Submit valid order details and verify that the confirmation contains
   `PAID`.
2. Submit an invalid quantity and verify that an error message is
   displayed.

### Unit Tests -- Not Implemented Yet

Unit tests for `OrderService` using JUnit 5 and Mockito have not been
written yet. The intended unit-test coverage includes successful
checkout, declined payment, invalid input, discount-boundary cases, and
verification of payment-gateway interactions.

## Continuous Integration

The GitHub Actions workflow is located at:

```text
.github/workflows/ci.yml
```

The assignment's complete pipeline is intended to run these stages in
order:

1. **Unit tests:** run `mvn clean test` inside `backend/`.
2. **API tests:** start the backend, wait for it to respond, and run
   the Playwright API tests.
3. **UI tests:** install Chromium, start the backend, and run the
   Playwright UI tests.

The UI test report should be uploaded as an artifact if the UI tests
fail.

> **Current limitation:** because unit tests have not been implemented,
> the unit-testing stage is not yet complete. The workflow should
> include a separate `unit-tests` job, and the `api-tests` job should
> depend on it, before the pipeline can be considered complete according
> to the assignment requirements.

## Repository

GitHub repository: <https://github.com/xzeromar/index1>

## Project Status

- [x] Spring Boot order application
- [x] REST endpoints for creating and retrieving orders
- [x] Simulated payment gateway
- [x] Playwright API tests
- [ ] JUnit 5 and Mockito unit tests
- [ ] Confirm that exactly two required UI tests are present and passing
- [ ] Complete CI pipeline with unit, API, and UI jobs
- [ ] Verify the successful and deliberate-failure workflow runs
- [ ] Complete and submit the project report
