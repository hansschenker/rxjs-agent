Feature: Customer Checkout

  Rule: Ignore duplicate submissions while checkout is active

    Scenario: Additional checkout request
      Given checkout is active
      When checkout request arrives
      Then checkout request is ignored
