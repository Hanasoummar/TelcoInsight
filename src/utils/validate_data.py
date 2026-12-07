
import great_expectations as gx

from great_expectations.core.expectation_suite import ExpectationSuite
from great_expectations.expectations import (
    ExpectColumnToExist,
    ExpectColumnValuesToNotBeNull,
    ExpectColumnValuesToBeInSet,
    ExpectColumnValuesToBeBetween
)


def validate_data(df):

    # 1. Create a Great Expectations context
    context = gx.get_context(mode="ephemeral")

    # 2. Create an expectation suite
    suite = ExpectationSuite(name="telco_churn_suite")

    # 3. Define required columns
    required_columns = [
        "customerID",
        "gender",
        "Partner",
        "Dependents",
        "InternetService",
        "Contract",
        "PhoneService",
        "TotalCharges",
        "MonthlyCharges",
        "tenure",
        "Churn"
    ]

    for col in required_columns:
        suite.add_expectation(
            ExpectColumnToExist(column=col)
        )

    # 4. Check missing values
    for col in ["customerID", "tenure", "MonthlyCharges"]:
        suite.add_expectation(
            ExpectColumnValuesToNotBeNull(column=col)
        )

    # 5. Check categorical values
    categorical_constraints = {
        "gender": ["Male", "Female"],
        "Partner": ["Yes", "No"],
        "Dependents": ["Yes", "No"],
        "PhoneService": ["Yes", "No"],
        "Contract": ["Month-to-month", "One year", "Two year"],
        "InternetService": ["DSL", "Fiber optic", "No"],
        "Churn": ["Yes", "No"]
    }

    for col, valid_values in categorical_constraints.items():
        suite.add_expectation(
            ExpectColumnValuesToBeInSet(
                column=col,
                value_set=valid_values
            )
        )

    # 6. Check numerical ranges
    suite.add_expectation(
        ExpectColumnValuesToBeBetween(
            column="tenure",
            min_value=0,
            max_value=120
        )
    )

    suite.add_expectation(
        ExpectColumnValuesToBeBetween(
            column="MonthlyCharges",
            min_value=0,
            max_value=200
        )
    )

    # 7. Add the expectation suite to the context
    context.suites.add(suite)

    # 8. Create a pandas data source and dataframe asset
    data_source = context.data_sources.add_pandas(
        name="telco_data_source"
    )

    data_asset = data_source.add_dataframe_asset(
        name="telco_dataframe"
    )

    # 9. Create a batch definition and batch
    batch_definition = data_asset.add_batch_definition_whole_dataframe(
        name="telco_batch_definition"
    )

    batch = batch_definition.get_batch(
        batch_parameters={"dataframe": df}
    )

    # 10. Validate the batch
    validation_results = batch.validate(suite)

    # 11. Collect failed expectations
    failed_expectations = []

    for result in validation_results.results:
        if not result.success:
            failed_expectations.append(
                result.expectation_config.type
            )

    total_checks = len(validation_results.results)
    passed_checks = total_checks - len(failed_expectations)

    print(f"\nTotal checks: {total_checks}")
    print(f"Passed checks: {passed_checks}")
    print(f"Failed checks: {len(failed_expectations)}")

    if validation_results.success:
        print("\nData validation passed.")
    else:
        print("\nData validation failed.")
        print("Failed expectations:", failed_expectations)

    return validation_results.success, failed_expectations
