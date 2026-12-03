---
name: java-spring
description: Build maintainable Java and Spring Boot services with clean DTO boundaries, transactional integrity, JPA performance hygiene, and structured exception handling. Use when developing Spring controllers, services, repositories, or configurations.
category: backend
tags: [java, spring-boot, jpa, rest, transactions]
complexity: high
version: 1.0.0
---

# Java & Spring Boot

## When to Use
- Implementing Spring Boot REST endpoints, service-layer transactions, or Spring Data JPA persistence.
- Resolving N+1 queries, transaction boundary bugs, or bean wiring issues.

## Core Standards
1. **Constructor Injection Only**
   - Use `final` fields with constructor injection (or Lombok `@RequiredArgsConstructor`). Never use field `@Autowired`.
2. **Separate Entities from DTOs**
   - Never expose `@Entity` classes directly in `@RestController` requests/responses (prevents over-posting, lazy-loading JSON errors, and schema coupling).
   - Validate request DTOs with Jakarta Bean Validation (`@Valid`, `@NotNull`, `@Size`).
3. **Transaction Boundaries**
   - Place `@Transactional` on **service** methods, not controllers or repositories.
   - Use `@Transactional(readOnly = true)` for query methods to enable dirty-checking skip and read optimizations.
   - Beware of self-invocation (`this.otherMethod()`) bypassing Spring AOP proxies.
4. **JPA / Hibernate Hygiene**
   - Default `@ManyToOne` / `@OneToOne` to `FetchType.LAZY`; never use `FetchType.EAGER` on collections.
   - Prevent N+1 queries with `JOIN FETCH`, `@EntityGraph`, or DTO projections.
   - Never keep `spring.jpa.open-in-view=true` unintentionally in production APIs.
5. **Centralized Error Handling**
   - Use `@RestControllerAdvice` + `@ExceptionHandler` returning RFC 7807 `ProblemDetail` (or a consistent error envelope).

## Guardrails
- Never catch `Exception` silently inside `@Transactional` if you expect rollback—checked exceptions do not roll back by default unless `rollbackFor` is specified.
- Never use `ddl-auto=update` in production; use Flyway or Liquibase migrations.
